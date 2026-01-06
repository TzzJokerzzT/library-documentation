import { Button } from "@lzzjokerzzl/react-ui-components";
import { useTranslation } from "react-i18next";

export const LanguageSwitcherDropdown = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    window.localStorage.setItem("lang_code", lng);
  };

  return (
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
      <Button
        type="button"
        onClick={() => changeLanguage("es")}
        className={`flex items-center gap-2 px-3 py-1.5 rounded transition-all ${
          i18n.language === "es"
            ? "bg-primary text-primary-foreground shadow"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        }`}
      >
        <span className="text-sm font-medium">ES</span>
      </Button>
      <Button
        type="button"
        onClick={() => changeLanguage("en")}
        className={`flex items-center gap-2 px-3 py-1.5 rounded transition-all ${
          i18n.language === "en"
            ? "bg-primary text-primary-foreground shadow"
            : "hover:bg-gray-200 dark:hover:bg-gray-700"
        }`}
      >
        <span className="text-sm font-medium">EN</span>
      </Button>
    </div>
  );
};
