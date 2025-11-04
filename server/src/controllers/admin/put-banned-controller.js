import { pool } from "../../libs/mysql.js";

export const putBannedController = async (req, res) => {
  // 블랙리스트 등록/해제
  await pool.query(`update examinee_user set status =
                        case
                            when status = 'active' then 'banned'
                            else 'active'
                        end
                    where user_id = ?
                `,[req.body.userId]);
    res.json({ success: "success" });
};