import { IconType } from 'react-icons';
import { 
    GrOverview, 
    GrServerCluster, 
    GrUser, 
    GrAlert,
    GrOrganization,
    GrUserSettings
} from "react-icons/gr";

import { RiProfileLine } from "react-icons/ri";
import { MdPayments, MdMessage } from "react-icons/md";

export interface Route {
    title: string;
    href: string;
    icon?: IconType;
  }

export const dashboardRoutes: Route[] = [
    {
        title: "Organizations",
        href: "/organizations",
        icon: GrOrganization
      },
      {
        title: "Account",
        href: "/account",
        icon: GrServerCluster
      },
    //   {
    //     title: "Members",
    //     href: "/",
    //     icon: GrUser
    //   },
    //   {
    //     title: "Alerts",
    //     href: "/",
    //     icon: GrAlert
    //   },
  ];

  export const organizationRoutes: Route[] = [
    {
        title: "Overview",
        href: "/",
        icon: GrOverview
      },
      {
        title: "Clusters",
        href: "/",
        icon: GrServerCluster
      },
      {
        title: "Members",
        href: "/",
        icon: GrUser
      },
      {
        title: "Alerts",
        href: "/",
        icon: GrAlert
      },
  ]

  export const accountRoutes: Route[] = [
    {
        title: "Profile",
        href: "/",
        icon: RiProfileLine
      },
      {
        title: "Payments",
        href: "/",
        icon: MdPayments
      },
      {
        title: "Preferences",
        href: "/",
        icon: GrUserSettings
      },
      {
        title: "Messages",
        href: "/",
        icon: MdMessage
      },
  ]