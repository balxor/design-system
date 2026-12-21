// DTrust icons (FND-007). Components and products import icons only from this package.
// Each icon is a Lucide icon with the DTrust defaults: 16px and a 1.5px line at every size.
import { createElement, forwardRef } from 'react';
import type { LucideIcon, LucideProps } from 'lucide-react';
import {
  ArrowDown as LucideArrowDown,
  ArrowRight as LucideArrowRight,
  ArrowUp as LucideArrowUp,
  ArrowUpDown as LucideArrowUpDown,
  Bell as LucideBell,
  BrickWall as LucideBrickWall,
  Calendar as LucideCalendar,
  Check as LucideCheck,
  ChevronDown as LucideChevronDown,
  ChevronLeft as LucideChevronLeft,
  ChevronRight as LucideChevronRight,
  ChevronUp as LucideChevronUp,
  Circle as LucideCircle,
  CircleArrowDown as LucideCircleArrowDown,
  CircleCheck as LucideCircleCheck,
  CircleDot as LucideCircleDot,
  CircleX as LucideCircleX,
  Clock as LucideClock,
  Cloud as LucideCloud,
  Columns3 as LucideColumns3,
  Columns3Cog as LucideColumns3Cog,
  Copy as LucideCopy,
  Database as LucideDatabase,
  Diamond as LucideDiamond,
  Download as LucideDownload,
  EllipsisVertical as LucideEllipsisVertical,
  Eye as LucideEye,
  EyeOff as LucideEyeOff,
  File as LucideFile,
  FileImage as LucideFileImage,
  FileText as LucideFileText,
  Globe as LucideGlobe,
  GripVertical as LucideGripVertical,
  HardDrive as LucideHardDrive,
  Inbox as LucideInbox,
  Info as LucideInfo,
  Layers as LucideLayers,
  LayoutDashboard as LucideLayoutDashboard,
  LayoutGrid as LucideLayoutGrid,
  List as LucideList,
  ListChecks as LucideListChecks,
  Lock as LucideLock,
  Maximize2 as LucideMaximize2,
  Menu as LucideMenu,
  Minus as LucideMinus,
  Monitor as LucideMonitor,
  Network as LucideNetwork,
  OctagonAlert as LucideOctagonAlert,
  PanelLeftClose as LucidePanelLeftClose,
  PanelLeftOpen as LucidePanelLeftOpen,
  Pencil as LucidePencil,
  Pin as LucidePin,
  Plus as LucidePlus,
  RefreshCw as LucideRefreshCw,
  Router as LucideRouter,
  Search as LucideSearch,
  SearchX as LucideSearchX,
  Server as LucideServer,
  ShieldAlert as LucideShieldAlert,
  Siren as LucideSiren,
  Star as LucideStar,
  Trash2 as LucideTrash2,
  TriangleAlert as LucideTriangleAlert,
  Upload as LucideUpload,
  User as LucideUser,
  Wifi as LucideWifi,
  Wrench as LucideWrench,
  X as LucideX,
  ZoomIn as LucideZoomIn,
  ZoomOut as LucideZoomOut,
} from 'lucide-react';

export type IconProps = LucideProps;
export type Icon = LucideIcon;

function dtrustIcon(icon: LucideIcon, name: string): LucideIcon {
  const Component = forwardRef<SVGSVGElement, LucideProps>((props, ref) =>
    createElement(icon, { size: 16, strokeWidth: 1.5, absoluteStrokeWidth: true, ...props, ref }),
  );
  Component.displayName = name;
  return Component as LucideIcon;
}

export const ArrowDown = dtrustIcon(LucideArrowDown, 'ArrowDown');
export const ArrowUp = dtrustIcon(LucideArrowUp, 'ArrowUp');
export const ArrowUpDown = dtrustIcon(LucideArrowUpDown, 'ArrowUpDown');
export const Bell = dtrustIcon(LucideBell, 'Bell');
export const Calendar = dtrustIcon(LucideCalendar, 'Calendar');
export const Check = dtrustIcon(LucideCheck, 'Check');
export const ChevronDown = dtrustIcon(LucideChevronDown, 'ChevronDown');
export const ChevronLeft = dtrustIcon(LucideChevronLeft, 'ChevronLeft');
export const ChevronRight = dtrustIcon(LucideChevronRight, 'ChevronRight');
export const CircleArrowDown = dtrustIcon(LucideCircleArrowDown, 'CircleArrowDown');
export const CircleCheck = dtrustIcon(LucideCircleCheck, 'CircleCheck');
export const CircleX = dtrustIcon(LucideCircleX, 'CircleX');
export const Diamond = dtrustIcon(LucideDiamond, 'Diamond');
export const Download = dtrustIcon(LucideDownload, 'Download');
export const EllipsisVertical = dtrustIcon(LucideEllipsisVertical, 'EllipsisVertical');
export const Circle = dtrustIcon(LucideCircle, 'Circle');
export const CircleDot = dtrustIcon(LucideCircleDot, 'CircleDot');
export const Copy = dtrustIcon(LucideCopy, 'Copy');
export const Upload = dtrustIcon(LucideUpload, 'Upload');
export const Clock = dtrustIcon(LucideClock, 'Clock');
export const RefreshCw = dtrustIcon(LucideRefreshCw, 'RefreshCw');
export const GripVertical = dtrustIcon(LucideGripVertical, 'GripVertical');
export const Maximize2 = dtrustIcon(LucideMaximize2, 'Maximize2');
export const Server = dtrustIcon(LucideServer, 'Server');
export const Database = dtrustIcon(LucideDatabase, 'Database');
export const Globe = dtrustIcon(LucideGlobe, 'Globe');
export const Layers = dtrustIcon(LucideLayers, 'Layers');
export const BrickWall = dtrustIcon(LucideBrickWall, 'BrickWall');
export const Cloud = dtrustIcon(LucideCloud, 'Cloud');
export const Monitor = dtrustIcon(LucideMonitor, 'Monitor');
export const Network = dtrustIcon(LucideNetwork, 'Network');
export const Router = dtrustIcon(LucideRouter, 'Router');
export const Wifi = dtrustIcon(LucideWifi, 'Wifi');
export const Columns3 = dtrustIcon(LucideColumns3, 'Columns3');
export const Columns3Cog = dtrustIcon(LucideColumns3Cog, 'Columns3Cog');
export const Star = dtrustIcon(LucideStar, 'Star');
export const Info = dtrustIcon(LucideInfo, 'Info');
export const Menu = dtrustIcon(LucideMenu, 'Menu');
export const Minus = dtrustIcon(LucideMinus, 'Minus');
export const OctagonAlert = dtrustIcon(LucideOctagonAlert, 'OctagonAlert');
export const Plus = dtrustIcon(LucidePlus, 'Plus');
export const Search = dtrustIcon(LucideSearch, 'Search');
export const TriangleAlert = dtrustIcon(LucideTriangleAlert, 'TriangleAlert');
export const X = dtrustIcon(LucideX, 'X');
export const ArrowRight = dtrustIcon(LucideArrowRight, 'ArrowRight');
export const Eye = dtrustIcon(LucideEye, 'Eye');
export const EyeOff = dtrustIcon(LucideEyeOff, 'EyeOff');
export const LayoutGrid = dtrustIcon(LucideLayoutGrid, 'LayoutGrid');
export const List = dtrustIcon(LucideList, 'List');
export const PanelLeftClose = dtrustIcon(LucidePanelLeftClose, 'PanelLeftClose');
export const PanelLeftOpen = dtrustIcon(LucidePanelLeftOpen, 'PanelLeftOpen');
export const HardDrive = dtrustIcon(LucideHardDrive, 'HardDrive');
export const LayoutDashboard = dtrustIcon(LucideLayoutDashboard, 'LayoutDashboard');
export const ListChecks = dtrustIcon(LucideListChecks, 'ListChecks');
export const ShieldAlert = dtrustIcon(LucideShieldAlert, 'ShieldAlert');
export const Siren = dtrustIcon(LucideSiren, 'Siren');
export const ChevronUp = dtrustIcon(LucideChevronUp, 'ChevronUp');
export const Inbox = dtrustIcon(LucideInbox, 'Inbox');
export const Lock = dtrustIcon(LucideLock, 'Lock');
export const SearchX = dtrustIcon(LucideSearchX, 'SearchX');
export const Wrench = dtrustIcon(LucideWrench, 'Wrench');
export const Pencil = dtrustIcon(LucidePencil, 'Pencil');
export const Pin = dtrustIcon(LucidePin, 'Pin');
export const File = dtrustIcon(LucideFile, 'File');
export const FileImage = dtrustIcon(LucideFileImage, 'FileImage');
export const FileText = dtrustIcon(LucideFileText, 'FileText');
export const Trash2 = dtrustIcon(LucideTrash2, 'Trash2');
export const User = dtrustIcon(LucideUser, 'User');
export const ZoomIn = dtrustIcon(LucideZoomIn, 'ZoomIn');
export const ZoomOut = dtrustIcon(LucideZoomOut, 'ZoomOut');
