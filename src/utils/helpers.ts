export const getCurrentLang = () => {
  let langCode = window.localStorage.getItem("lang_code");
  if (!langCode) {
    const userLocale =
      navigator.languages && navigator.languages.length
        ? navigator.languages[0]
        : navigator.language;
    langCode = userLocale.split("-")[0];
  }

  return langCode;
};

export const formatText = (text: string) => {
  return text.charAt(0).toUpperCase() + text.slice(1);
};
