let pollingId;
let errorCount = 0;

const pollingStatus = async () => {
  try {
    const res = await fetch('/test/status');
    const data = await res.json();
    errorCount = 0; // 정상 응답 시 리셋

    if (data.success && data.redirect) {
      clearInterval(pollingId);
      alert('부정행위로 인해 시험을 강제 종료합니다.');
      location.href = data.redirect;
    }
  } catch (err) {
    errorCount++;
    if (errorCount > 5) {
      clearInterval(pollingId);
      console.warn("연속 오류로 폴링 중단");
    }
  }
};

pollingStatus();
pollingId = setInterval(pollingStatus, 2000);