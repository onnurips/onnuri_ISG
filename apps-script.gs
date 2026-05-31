const ADMIN_TOKEN = 'CHANGE_THIS_TO_A_LONG_RANDOM_TOKEN';
const MEMBERS_SHEET = 'members';
const MEMBERS_HEADERS = ['record_id', 'club_id', 'member_name', 'submitted_at', 'status', 'note', 'source'];

const SHEET_NAME_TO_CLUB_ID = {
  club_1: '1',
  club_2: '2',
  club_3: '3',
  club_4: '4',
  club_5: '5',
  club_6: '6',
  club_7: '7',
  club_8: '8',
  club_9: '9',
  '반려동물산책': '1',
  '야구관람': '2',
  '러닝': '3',
  '장산등산': '4',
  '카페투어': '5',
  '아침걷기': '6',
  '야간온라인기도': '7',
  '근력운동': '8',
  '검도': '9'
};

function doGet(e) {
  ensureMembersSheet_();
  const action = (e && e.parameter && e.parameter.action) || 'members';

  if (action === 'health') {
    return jsonOutput_({ ok: true, message: 'alive' });
  }

  if (action === 'members') {
    return jsonOutput_({ ok: true, data: getPublicMembers_() });
  }

  if (action === 'admin_members') {
    const token = (e.parameter.token || '').trim();
    if (!isValidToken_(token)) {
      return jsonOutput_({ ok: false, message: 'Unauthorized' });
    }
    return jsonOutput_({ ok: true, rows: getAllMemberRows_() });
  }

  return jsonOutput_({ ok: false, message: 'Unknown action' });
}

function doPost(e) {
  ensureMembersSheet_();
  const action = (e && e.parameter && e.parameter.action) || '';
  const token = (e && e.parameter && e.parameter.token) || '';

  if (!isValidToken_(token)) {
    return jsonOutput_({ ok: false, message: 'Unauthorized' });
  }

  if (action === 'manual_add') {
    const clubId = String(e.parameter.clubId || '').trim();
    const memberName = String(e.parameter.memberName || '').trim();
    const note = String(e.parameter.note || '').trim();
    if (!clubId || !memberName) {
      return jsonOutput_({ ok: false, message: 'clubId와 memberName이 필요합니다.' });
    }
    appendMember_(clubId, memberName, note, 'approved', 'manual');
    return jsonOutput_({ ok: true, message: 'added' });
  }

  if (action === 'update_status') {
    updateMemberStatus_(String(e.parameter.recordId || '').trim(), String(e.parameter.status || 'pending').trim());
    return jsonOutput_({ ok: true, message: 'updated' });
  }

  if (action === 'delete_member') {
    deleteMember_(String(e.parameter.recordId || '').trim());
    return jsonOutput_({ ok: true, message: 'deleted' });
  }

  return jsonOutput_({ ok: false, message: 'Unknown action' });
}

function onFormSubmit(e) {
  ensureMembersSheet_();

  const sheet = e.range.getSheet();
  const sheetName = sheet.getName();
  const clubId = SHEET_NAME_TO_CLUB_ID[sheetName] || SHEET_NAME_TO_CLUB_ID[normalizeSheetName_(sheetName)];
  if (!clubId) {
    throw new Error('시트명과 club_id 매핑을 찾을 수 없습니다: ' + sheetName);
  }

  const name = extractMemberName_(e);
  if (!name) {
    throw new Error('폼 응답에서 이름 항목을 찾지 못했습니다. 질문 제목에 "이름"을 포함해 주세요.');
  }

  appendMember_(clubId, name, '', 'approved', sheetName);
}

function ensureMembersSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(MEMBERS_SHEET);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(MEMBERS_SHEET);
    sheet.getRange(1, 1, 1, MEMBERS_HEADERS.length).setValues([MEMBERS_HEADERS]);
    sheet.setFrozenRows(1);
  }

  const currentHeaders = sheet.getRange(1, 1, 1, MEMBERS_HEADERS.length).getValues()[0];
  if (currentHeaders.join('|') !== MEMBERS_HEADERS.join('|')) {
    sheet.getRange(1, 1, 1, MEMBERS_HEADERS.length).setValues([MEMBERS_HEADERS]);
  }
}

function getMembersSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(MEMBERS_SHEET);
}

function getPublicMembers_() {
  const rows = getAllMemberRows_().filter(function (row) {
    return row.status === 'approved';
  });

  const grouped = {};
  rows.forEach(function (row) {
    if (!grouped[row.clubId]) grouped[row.clubId] = [];
    grouped[row.clubId].push({
      recordId: row.recordId,
      memberName: row.memberName,
      submittedAt: row.submittedAt,
      note: row.note,
      status: row.status,
      source: row.source
    });
  });
  return grouped;
}

function getAllMemberRows_() {
  const sheet = getMembersSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];

  const values = sheet.getRange(2, 1, lastRow - 1, MEMBERS_HEADERS.length).getValues();
  return values
    .filter(function (row) { return row[0]; })
    .map(function (row) {
      return {
        recordId: row[0],
        clubId: String(row[1]),
        memberName: String(row[2]),
        submittedAt: row[3],
        status: String(row[4] || 'pending'),
        note: String(row[5] || ''),
        source: String(row[6] || '')
      };
    })
    .sort(function (a, b) {
      return new Date(b.submittedAt) - new Date(a.submittedAt);
    });
}

function appendMember_(clubId, memberName, note, status, source) {
  const sheet = getMembersSheet_();
  const recordId = Utilities.getUuid();
  sheet.appendRow([
    recordId,
    String(clubId),
    String(memberName).trim(),
    new Date(),
    status || 'approved',
    note || '',
    source || 'form'
  ]);
  return recordId;
}

function updateMemberStatus_(recordId, status) {
  if (!recordId) throw new Error('recordId가 필요합니다.');
  const sheet = getMembersSheet_();
  const values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === recordId) {
      sheet.getRange(i + 1, 5).setValue(status);
      return;
    }
  }
  throw new Error('대상 recordId를 찾지 못했습니다.');
}

function deleteMember_(recordId) {
  if (!recordId) throw new Error('recordId가 필요합니다.');
  const sheet = getMembersSheet_();
  const values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === recordId) {
      sheet.deleteRow(i + 1);
      return;
    }
  }
  throw new Error('삭제할 대상을 찾지 못했습니다.');
}

function extractMemberName_(e) {
  const namedValues = e.namedValues || {};
  const keys = Object.keys(namedValues);
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].indexOf('이름') > -1) {
      const value = namedValues[keys[i]];
      return Array.isArray(value) ? String(value[0] || '').trim() : String(value || '').trim();
    }
  }

  const values = e.values || [];
  if (values.length >= 2) {
    return String(values[1] || '').trim();
  }
  return '';
}

function normalizeSheetName_(name) {
  return String(name || '').trim().toLowerCase();
}

function isValidToken_(token) {
  return token && token === ADMIN_TOKEN;
}

function jsonOutput_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
