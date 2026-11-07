import {
  Home, BookOpen, Layers, PencilLine, Gamepad2, LayoutGrid, Languages, Users,
  Tag, Palette, Zap, Gauge, User, Target, MoveRight, Link2, Megaphone,
  ListChecks, Search, FolderTree, TextCursorInput, Wrench, Microscope,
  Crosshair, Brain, Puzzle, Timer,
} from 'lucide-react'

const ICONOS = {
  Home, BookOpen, Layers, PencilLine, Gamepad2, LayoutGrid, Languages, Users,
  Tag, Palette, Zap, Gauge, User, Target, MoveRight, Link2, Megaphone,
  ListChecks, Search, FolderTree, TextCursorInput, Wrench, Microscope,
  Crosshair, Brain, Puzzle, Timer,
}

export const getIcono = (nombre) => ICONOS[nombre] ?? BookOpen
