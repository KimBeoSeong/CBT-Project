export const verifyBanned = (req, res, next) => {
  if(req.session.user.status ==  'banned'){
    return res.send(`
      <script>
        alert("접근이 제한된 계정입니다. 시험 목록으로 이동합니다.");
        window.location.href = "/pages/exam-list";
      </script>
    `);
  }
  next();
};
