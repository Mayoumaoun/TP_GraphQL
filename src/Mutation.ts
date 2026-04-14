import { Context } from "./main";

export const Mutation ={
    createCv: (__:unknown, { input }, { db , pubsub}: Context)=> {
        const user= db.users.find((user)=> user.id === Number(input.userId));
        if(user=== undefined) return null;
        const newCV = {
            id: db.cvs.length + 1,
            userId: input.userId,
            name: input.name,
            age: input.age,
            job: input.job,
            };

        input.skillsIds.forEach((skillId) => { 
            const skl=db.skills.find((skill)=> skill.id === Number(skillId));
            if(skl !== undefined){
                db.cvSkills.push({ cvId: newCV.id, skillId });
            }
            });
        db.cvs.push(newCV);
        pubsub.publish("ajoutCv",{cv:newCV});
        return newCV;
    },
    updateCv: (__:unknown, {id ,input }, { db, pubsub }: Context)=> {
        const cvIndex = db.cvs.findIndex((cv) => cv.id === Number(id));

        if (cvIndex === -1) return null;

        db.cvs[cvIndex] = {
        ...db.cvs[cvIndex],
        ...(input.name !== undefined && { name: input.name }),
        ...(input.age !== undefined && { age: input.age }),
        ...(input.job !== undefined && { job: input.job }),
        };

        if (input.skillsIds !== undefined) {
        db.cvSkills = db.cvSkills.filter((cs) => cs.cvId !== Number(id));
        input.skillsIds.forEach((skillId) => {
            const skl=db.skills.find((skill)=> skill.id === Number(skillId));
            if(skl !== undefined){
                db.cvSkills.push({ cvId: Number(id), skillId });
            }
        });
        }
        pubsub.publish("updateCv",{cv:{id,...input}});
        return db.cvs[cvIndex]; 
    },
    deleteCv: (__:unknown, {id}, {db, pubsub}: Context)=>{
        const cv = db.cvs.find((cv) => cv.id === Number(id));
        if( !cv) return null
        db.cvSkills = db.cvSkills.filter((item) => item.cvId !== Number(id));
        db.cvs = db.cvs.filter((cv) => cv.id !== Number(id));
        pubsub.publish("deleteCv",{cv:cv});
        return cv;
    }

}