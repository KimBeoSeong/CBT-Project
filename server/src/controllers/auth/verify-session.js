export const verifySession = (req, res, next) => {
  if (!req.session?.user || !req.session?.user?.role !== 'member') {
    return res.redirect("/pages/login");
  }
  next();
};
