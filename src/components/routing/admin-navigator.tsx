import { NavigationProps } from "@/types";
import { usePathname, useRouter } from "next/navigation";
import React, { ComponentType } from "react";
import NavbarButton from "../molecules/nav-bar-button";
import { SUB_MENU_LINKS } from "@/constants";
import { motion } from "framer-motion";
type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  item: (NavigationProps & { icon: ComponentType<any> })[];
  hover: boolean;
};

const AdminNavigator = (props: Props) => {
  const [openSubMenu, setOpenSubMenu] = React.useState<string | null>(null);
  const path = usePathname();
  const endpath = path.split("/").at(-1);
  const router = useRouter();
  const { item, hover } = props;

  return (
    <nav className=" flex flex-col gap-4 w-full h-screen items-start hover:items-start hover:pl-0 pt-10">
      {item?.map((nav) => {
        const Icon = nav.icon;
        if(nav.href === "home") {
          return (
            <div key={nav.name}>
            <NavbarButton
            key={nav.name}
            onClick={() => {if(openSubMenu === 'home') {
              setOpenSubMenu(null)
            } else {
              setOpenSubMenu('home')
            }}}
            name={nav.name}
            isCurrentPath={endpath === 'gallery' || endpath === 'hero' || endpath === 'banner'}
          >
            <Icon />
          </NavbarButton>
          {(path?.includes("home") || openSubMenu === 'home' ) && hover &&  (
            <motion.div className="ml-10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
            {SUB_MENU_LINKS.home.map((sub) => {
              const Icon = sub.icon;
              return (
              <NavbarButton
                key={sub.name}
                onClick={() => router.push(sub.href)}
                name={sub.name}
                isCurrentPath={endpath === sub.href.split("/").at(-1)}
              >
                <Icon />
              </NavbarButton>
            )})}
            </motion.div>
          )}
          </div>
          )
        }
        return (
          <NavbarButton
            key={nav.name}
            onClick={() => router.push(nav.href)}
            name={nav.name}
            isCurrentPath={endpath === nav.href}
          >
            <Icon />
          </NavbarButton>
        );
      })}
    </nav>
  );
};

export default AdminNavigator;
