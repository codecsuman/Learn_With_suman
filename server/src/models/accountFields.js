export const accountFields = {
  profile: {
    fullName: { type: String, trim: true, maxlength: 100, default: '' },
    bio: { type: String, trim: true, maxlength: 1000, default: '' },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    education: { type: String, trim: true, maxlength: 160, default: '' },
    profession: { type: String, trim: true, maxlength: 160, default: '' },
    website: { type: String, trim: true, maxlength: 300, default: '' },
    githubUrl: { type: String, trim: true, maxlength: 300, default: '' },
    linkedinUrl: { type: String, trim: true, maxlength: 300, default: '' },
  },
  sessionVersion: { type: Number, default: 0, min: 0 },
  avatarPresent: { type: Boolean, default: false },
  avatarVersion: { type: Number, default: 0 },
};
