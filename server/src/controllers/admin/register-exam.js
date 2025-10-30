/**
 * 시험 등록 요청을 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const registerExam =  (req, res) => {
  const registeredExams = [];
  const { enterExam, examStartDate, examEndDate, registerDate } = req.body;

  //examConfigView에서 받은 값 여기서 처리.
  // enterExam : "정보처리기능사"
  // examEndDate : "2025-10-31T14:38"
  // examStartDate : "2025-10-29T14:38"
  // registerDate : "2025-10-02"

  const isDuplicate = registeredExams.some(
    exam =>
      exam.enterExam === enterExam && exam.registerDate === registerDate
  );

  if (isDuplicate) {
    return res.status(400).json({ message: '이미 등록된 시험입니다.' });
  }

  registeredExams.push({ enterExam, registerDate, examStartDate, examEndDate });
  console.log('등록 완료:', registeredExams);

  res.json({ message: '등록이 완료되었습니다.' });
}