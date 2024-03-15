class I {
  idinfo: idinfo[];
  skills: Skill[];
  experiences: Experience[];
  projects: string;
  aboutme: string;
  contact: string[];
  hobbies: string[];
  addExperience: (Experience) => {};
  constructor(idinfo: {}, aboutme: string, experiences: [], skills: []) {}
}

class idinfo {
  constructor(
    firstname: string,
    lastname: string,
    profession: string,
    profileimgurl: string
  ) {}
}
class Experience {
  organization: string;
  job: string;
  description: string;
  link: URL;
  constructor(
    organization: string,
    job: string,
    description: string,
    link: URL
  ) {}
}
enum iconType {
  "img",
  "png",
  "ico",
  "svg",
}
class Skill {
  text: string;
  iconLink: string;
  type: iconType;
  constructor(text: string, iconLink: string, type: iconType) {}
}
export default I;
