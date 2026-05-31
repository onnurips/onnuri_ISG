(function () {
  if (document.body.dataset.page !== 'admin') return;

  const { CONFIG, CLUBS, formatDate, escapeHtml } = window.MOIM_APP;
  const tokenInput = document.getElementById('adminTokenInput');
  const connectBtn = document.getElementById('connectAdminBtn');
  const statusBox = document.getElementById('adminStatus');
  const refreshBtn = document.getElementById('refreshAdminBtn');
  const logoutBtn = document.getElementById('logoutAdminBtn');
  const manualForm = document.getElementById('manualAddForm');
  const manualClubId = document.getElementById('manualClubId');
  const manualName = document.getElementById('manualMemberName');
  const manualNote = document.getElementById('manualNote');
  const clubFilter = document.getElementById('adminClubFilter');
  const tableWrap = document.getElementById('adminMemberTableWrap');

  let members = [];

  function getToken() {
    return localStorage.getItem('busanOnnuriMoimAdminToken') || '';
  }

  function setToken(token) {
    localStorage.setItem('busanOnnuriMoimAdminToken', token);
  }

  function clearToken() {
    localStorage.removeItem('busanOnnuriMoimAdminToken');
  }

  function isApiReady() {
    return CONFIG.apiBaseUrl && !CONFIG.apiBaseUrl.includes('YOUR_APPS_SCRIPT_WEBAPP_URL');
  }

  function setStatus(message, isError) {
    statusBox.textContent = message;
    statusBox.style.color = isError ? '#dc2626' : '#6d6677';
  }

  function getClubName(clubId) {
    const club = CLUBS.find((item) => item.id === String(clubId));
    return club ? club.name : `모임 ${clubId}`;
  }

  function fillClubSelects() {
    const clubOptions = CLUBS.map((club) => `<option value="${club.id}">${club.name}</option>`).join('');
    manualClubId.innerHTML = clubOptions;
    clubFilter.innerHTML = `<option value="all">전체 모임</option>${clubOptions}`;
  }

  async function fetchAdminMembers() {
    const token = getToken();
    if (!token) {
      setStatus('관리자 토큰을 먼저 입력해 주세요.', true);
      return;
    }
    if (!isApiReady()) {
      setStatus('app.js의 apiBaseUrl에 Apps Script 배포 URL을 입력해 주세요.', true);
      tableWrap.innerHTML = '<div class="table-empty">아직 API URL이 설정되지 않았습니다.</div>';
      return;
    }

    setStatus('관리자 데이터를 불러오는 중입니다...', false);
    try {
      const url = `${CONFIG.apiBaseUrl}?action=admin_members&token=${encodeURIComponent(token)}`;
      const response = await fetch(url);
      const data = await response.json();
      if (!data.ok) throw new Error(data.message || '관리자 데이터 조회 실패');
      members = data.rows || [];
      renderTable();
      setStatus(`총 ${members.length}건의 참여자 데이터를 불러왔습니다.`, false);
    } catch (error) {
      setStatus(error.message, true);
      tableWrap.innerHTML = '<div class="table-empty">관리자 데이터를 불러오지 못했습니다.</div>';
    }
  }

  async function postAction(action, payload) {
    const token = getToken();
    if (!token) throw new Error('관리자 토큰이 없습니다.');
    if (!isApiReady()) throw new Error('API URL이 설정되지 않았습니다.');

    const body = new URLSearchParams({ action, token, ...payload });
    const response = await fetch(CONFIG.apiBaseUrl, {
      method: 'POST',
      body
    });
    const data = await response.json();
    if (!data.ok) throw new Error(data.message || '요청에 실패했습니다.');
    return data;
  }

  function renderTable() {
    const filterValue = clubFilter.value || 'all';
    const filtered = filterValue === 'all'
      ? members
      : members.filter((row) => String(row.clubId) === String(filterValue));

    if (!filtered.length) {
      tableWrap.innerHTML = '<div class="table-empty">표시할 참여자 데이터가 없습니다.</div>';
      return;
    }

    tableWrap.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>이름</th>
            <th>모임</th>
            <th>상태</th>
            <th>메모</th>
            <th>등록일</th>
            <th>출처</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map((row) => `
            <tr data-record-id="${escapeHtml(row.recordId)}">
              <td><strong>${escapeHtml(row.memberName)}</strong></td>
              <td>${escapeHtml(getClubName(row.clubId))}</td>
              <td><span class="status-pill status-${escapeHtml(row.status)}">${escapeHtml(row.status)}</span></td>
              <td>${escapeHtml(row.note || '')}</td>
              <td>${escapeHtml(formatDate(row.submittedAt))}</td>
              <td>${escapeHtml(row.source || '-')}</td>
              <td>
                <div class="table-action-group">
                  <select class="status-select">
                    <option value="approved" ${row.status === 'approved' ? 'selected' : ''}>approved</option>
                    <option value="pending" ${row.status === 'pending' ? 'selected' : ''}>pending</option>
                    <option value="rejected" ${row.status === 'rejected' ? 'selected' : ''}>rejected</option>
                  </select>
                  <button class="btn btn-outline action-save-status">상태저장</button>
                  <button class="btn btn-outline action-delete-member">삭제</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  connectBtn.addEventListener('click', () => {
    const token = tokenInput.value.trim();
    if (!token) {
      setStatus('토큰을 입력해 주세요.', true);
      return;
    }
    setToken(token);
    fetchAdminMembers();
  });

  refreshBtn.addEventListener('click', fetchAdminMembers);

  logoutBtn.addEventListener('click', () => {
    clearToken();
    tokenInput.value = '';
    members = [];
    tableWrap.innerHTML = '<div class="table-empty">토큰 연결 후 데이터가 표시됩니다.</div>';
    setStatus('관리자 토큰이 해제되었습니다.', false);
  });

  manualForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    try {
      await postAction('manual_add', {
        clubId: manualClubId.value,
        memberName: manualName.value.trim(),
        note: manualNote.value.trim()
      });
      manualForm.reset();
      setStatus('참여자가 추가되었습니다.', false);
      await fetchAdminMembers();
    } catch (error) {
      setStatus(error.message, true);
    }
  });

  clubFilter.addEventListener('change', renderTable);

  tableWrap.addEventListener('click', async (event) => {
    const row = event.target.closest('tr[data-record-id]');
    if (!row) return;
    const recordId = row.dataset.recordId;

    if (event.target.classList.contains('action-save-status')) {
      const status = row.querySelector('.status-select').value;
      try {
        await postAction('update_status', { recordId, status });
        setStatus('상태가 저장되었습니다.', false);
        await fetchAdminMembers();
      } catch (error) {
        setStatus(error.message, true);
      }
    }

    if (event.target.classList.contains('action-delete-member')) {
      if (!window.confirm('이 참여자 데이터를 삭제할까요?')) return;
      try {
        await postAction('delete_member', { recordId });
        setStatus('참여자 데이터가 삭제되었습니다.', false);
        await fetchAdminMembers();
      } catch (error) {
        setStatus(error.message, true);
      }
    }
  });

  fillClubSelects();
  tableWrap.innerHTML = '<div class="table-empty">토큰 연결 후 데이터가 표시됩니다.</div>';

  const savedToken = getToken();
  if (savedToken) {
    tokenInput.value = savedToken;
    fetchAdminMembers();
  }
})();
