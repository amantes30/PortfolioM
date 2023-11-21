class User {
  firstname: string;
  lastname: string;
  profession: string;
  profileimgurl: string;
  skills: Skill[];
  experiences: Experience[];
  projects: string;
  aboutme: string;
  contact: string[];
  hobbies: string[];
  constructor(
    firstname: string,
    lastname: string,
    profession: string,
    profileimgurl: string,
    aboutme: string,
    experiences: [],
    skills:[]
  ) {}
}

class Experience {
  constructor(
    public organization: string,
    public job: string,
    public description: string
  ) {}
}
class Skill{
    constructor(
        public text : string,
        public icon : string,
        public type : string
    ){}
}
export default User;
