import {
  Home, BookOpen, Layers, PencilLine, Gamepad2, LayoutGrid, Languages, Users,
  Tag, Palette, Zap, Gauge, User, Target, MoveRight, Link2, Megaphone,
  ListChecks, Search, FolderTree, TextCursorInput, Wrench, Microscope,
  Crosshair, Brain, Puzzle, Timer,
  Briefcase, BookText, Headphones, Mic, PenTool, Globe, Newspaper, Sparkles, Compass, Bot,
  BookMarked, Plane, Flame,
} from 'lucide-react'

const ICONOS = {
  Home, BookOpen, Layers, PencilLine, Gamepad2, LayoutGrid, Languages, Users,
  Tag, Palette, Zap, Gauge, User, Target, MoveRight, Link2, Megaphone,
  ListChecks, Search, FolderTree, TextCursorInput, Wrench, Microscope,
  Crosshair, Brain, Puzzle, Timer,
  Briefcase, BookText, Headphones, Mic, PenTool, Globe, Newspaper, Sparkles, Compass, Bot,
  BookMarked, Plane, Flame,
}

export const getIcono = (nombre) => ICONOS[nombre] ?? BookOpen
