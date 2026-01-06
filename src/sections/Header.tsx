import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  SidebarTrigger,
} from "@lzzjokerzzl/react-ui-components";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Logo } from "../assets/icons/Logo";
import { LanguageSwitcherDropdown } from "../share/LanguageSwitcher";

export const Header = ({ className = "" }: { className?: string }) => {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState("home");

  const menuItems = [
    { key: "home", label: t("header.home") },
    { key: "features", label: t("header.features") },
    { key: "pricing", label: t("header.pricing") },
    { key: "about", label: t("header.about") },
    { key: "contact", label: t("header.contact") },
  ];
  return (
    <Navbar className={className}>
      <NavbarBrand>
        <SidebarTrigger />
        <Logo />
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {menuItems.map((item) => (
          <NavbarItem key={item.key} isActive={activeItem === item.key}>
            <Button color="primary" onClick={() => setActiveItem(item.key)}>
              {item.label}
            </Button>
          </NavbarItem>
        ))}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem>
          <LanguageSwitcherDropdown />
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
};
