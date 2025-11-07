const questionNumber = document.querySelector('#qNumber')?.value;

const applicationId = document.querySelector('#application-id')?.value;

(async () => {
  await fetch('/test/logging', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ questionNumber, applicationId }),
  });
})();