import { Context } from "./main";


export const Query= {
    cvs:  (_: unknown, __: unknown, { db }: Context)=> db.cvs,
    cv: (_,{ id },{ db }) => db.cvs.find((cv)=> cv.id === Number(id)),
}
export const CV = {
        user: (parent,__: unknown, {db}:Context)=> db.users.find((user)=> user.id === parent.userId),
        skills: (parent,__: unknown, {db}:Context) => {
                const skillsIds= db.cvSkills.filter((item)=> item.cvId === parent.id).map((item)=> item.skillId);
                return db.skills.filter((skill)=>skillsIds.includes(skill.id));
        }
    }