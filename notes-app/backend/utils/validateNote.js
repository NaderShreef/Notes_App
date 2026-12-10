const MAX_TITLE_LENGTH = 40;

const validateTitle = (title) => {
  const cleanTitle = typeof title === "string" ? title.trim() : "";

  if (!cleanTitle) {
    return { message: "Please add a title" };
  }
  if (cleanTitle.length > MAX_TITLE_LENGTH) {
    return { message: `Title must be ${MAX_TITLE_LENGTH} characters or less` };
  }
  return { cleanTitle };
};

module.exports = { validateTitle };
