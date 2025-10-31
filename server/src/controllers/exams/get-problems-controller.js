import { questionLists } from '../../mocks/question-list.js';

/**
 * 문제들을 불러와서 처리하는 컨트롤러
 * @param {import('express').Request} req 
 * @param {import('express').Response} res 
 */
export const getProblemsController = (req, res) => {
    res.json({ data: questionLists, success: true });
};