import { logger } from "../../libs/winston.js";
import { getAppliedExam } from "../../services/main/get-applied-exams.js";
import { getMemberProfile } from "../../services/main/get-member-profile.js";
import { catchError } from "../../utils/index.js";

/**
 * 회원 정보를 가져오는 컨트롤러
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
export const getMemberInfo = async (req, res) => {
  try {
    const userId = req.session?.user?.userId;

    if (!userId) {
      return res.send(catchError('세션이 만료되었거나 로그인 정보가 없습니다.'));
    }

    const { appliedExams, testedExams } = await getAppliedExam(userId);

    const { profile } = await getMemberProfile(userId);

    if (!profile) {
      return res.send(catchError('회원정보를 찾을 수 없습니다.'));
    }

    res.render('main/my-page', {
      profile,
      appliedExams,
      testedExams,
    });
  } catch (err) {
    logger.error(err.message || err);
    res.send(catchError(err.message));
  }
};
