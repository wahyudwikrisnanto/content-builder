export type ElementType =
  | 'text'
  | 'image'
  | 'shape'
  | 'video'
  | 'divider'
  | 'container'
  | 'frame'
  | 'code'
  | 'button'
  | 'input'
  | 'icon'
export type IconPosition = 'leading' | 'trailing'
export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'radio'
export type ShapeType = 'rect' | 'circle' | 'line'
export type SidebarTab = 'elements' | 'layers' | 'textStyles' | 'variables'
export type TextAlign = 'left' | 'center' | 'right' | 'justify'
export type ListType = 'none' | 'bullet' | 'number'
export type FontWeight = '300' | '400' | '500' | '600' | '700'
export type ObjectFit = 'cover' | 'contain' | 'fill'
export type LayoutDirection = 'none' | 'vertical' | 'horizontal'
export type LayoutAlign = 'start' | 'center' | 'end' | 'stretch'

export interface BorderRadiusOptions {
  borderTopLeftRadius?: number
  borderTopRightRadius?: number
  borderBottomLeftRadius?: number
  borderBottomRightRadius?: number
}

export interface ElementStyles {
  fontSize?: number
  fontFamily?: string
  fontWeight?: FontWeight | string
  fontStyle?: 'normal' | 'italic'
  textDecoration?: 'none' | 'underline'
  color?: string
  backgroundColor?: string
  textAlign?: TextAlign
  lineHeight?: number
  letterSpacing?: number
  borderRadius?: number | BorderRadiusOptions
  padding?: number
  paddingTop?: number
  paddingRight?: number
  paddingBottom?: number
  paddingLeft?: number
  borderWidth?: number
  borderColor?: string
  opacity?: number
  objectFit?: ObjectFit
  objectPosition?: string
  listType?: ListType
  textStrokeWidth?: number
  textStrokeColor?: string
}

export interface CmsElement {
  id: string
  type: ElementType
  shapeType?: ShapeType
  x: number
  y: number
  width: number
  height: number
  content: string
  styles: ElementStyles
  visible: boolean
  locked: boolean
  parentId?: string | null
  name?: string
  dataAttributes?: Record<string, string>
  language?: string
  href?: string
  target?: '_self' | '_blank'
  copyEnabled?: boolean
  responsive?: boolean
  clipContent?: boolean
  advancedBorderRadius?: boolean
  // Auto-layout (frames only). direction 'none' = free positioning
  layoutDirection?: LayoutDirection
  layoutGap?: number
  layoutPadding?: number
  layoutAlign?: LayoutAlign
  layoutGrow?: boolean
  /** User manually resized height — auto-size stops shrinking below this. */
  manualHeight?: boolean
  /** Grow element height to fit content. */
  growHeight?: boolean
  // input element fields
  inputType?: InputType
  placeholder?: string
  inputLabel?: string
  required?: boolean
  inputOptions?: string // newline-separated options for select/radio
  // icon element or button-embedded icon
  iconName?: string
  iconSize?: number
  iconPosition?: IconPosition
  iconGap?: number
}

export type FactoryKey =
  | 'text'
  | 'text-heading'
  | 'text-subheading'
  | 'text-body'
  | 'text-caption'
  | 'image'
  | 'shape-rect'
  | 'shape-circle'
  | 'shape-line'
  | 'video'
  | 'divider'
  | 'container'
  | 'frame'
  | 'code'
  | 'button'
  | 'input'
  | 'input-text'
  | 'input-email'
  | 'input-password'
  | 'input-number'
  | 'input-textarea'
  | 'input-select'
  | 'input-checkbox'
  | 'input-radio'
  | 'icon'

export type Factory = (x?: number, y?: number) => CmsElement

export type GuideAxis = 'x' | 'y'
export interface Guide {
  axis: GuideAxis
  pos: number
  start: number
  end: number
}

export interface CmsState {
  elements: CmsElement[]
  selectedId: string | null
  selectedIds: string[]
  editingTextId: string | null
  allSelected: boolean
  canvasWidth: number
  canvasHeight: number
  zoom: number
  sidebarTab: SidebarTab
  history: { elements: CmsElement[]; customVariables: BuilderVariable[] }[]
  future: { elements: CmsElement[]; customVariables: BuilderVariable[] }[]
  guides: Guide[]
  fullscreen: boolean
  flexibleHeight: boolean
  preview: boolean
  previewFullscreen: boolean
  previewResponsive: boolean
  previewZoom: number
  sidebarHidden: boolean
  propertiesHidden: boolean
  customVariables: BuilderVariable[]
}

export interface CanvasPreset {
  label: string
  w: number
  h: number
  /** Mark as the default preset. Auto-set when only one preset is provided. */
  default?: boolean
}

export type SidebarSection = 'elements' | 'layers' | 'textStyles' | 'variables'

export interface SidebarConfig {
  /**
   * Which sections to show and in what order.
   * Omit to show all three in default order.
   * Pass [] to hide the sidebar entirely.
   */
  sections?: SidebarSection[]
  /** Per-section label / visibility overrides. */
  sectionOptions?: Partial<Record<SidebarSection, { label?: string; hidden?: boolean }>>
}

export type CanvasHeightMode = 'flexible' | 'fixed'

export const VARIABLE_TYPES = ['text', 'number', 'money', 'date'] as const
export type VariableType = (typeof VARIABLE_TYPES)[number]

export interface BuilderVariable {
  value: string
  name: string
  desc: string
  type?: VariableType
}

export interface BuilderConfig {
  /** Variables available from the sidebar. */
  variables?: BuilderVariable[]
  /**
   * Canvas size presets for the toolbar dropdown.
   * - Omitted / empty → built-in presets.
   * - Exactly 1 item → applied as default on mount, dropdown hidden.
   * - Multiple items → shown in dropdown; item with default:true (or index 0) applied on mount.
   */
  canvasSizes?: CanvasPreset[]
  /** Sidebar panel configuration. */
  sidebar?: SidebarConfig
  /** Sets initial flexibleHeight state. Default: 'fixed'. */
  canvasHeightMode?: CanvasHeightMode
  /** Show the "Scale content to fit" toggle in the preset dropdown. Default: true. */
  showScaleToggle?: boolean
  /** Suggested data-* attribute names shown in the Properties dropdown. */
  dataAttributeSuggestions?: string[]
  /** Disable width editing (canvas size input only). */
  disableWidth?: boolean
  /** Disable height editing (Properties panel input + canvas resize handles). */
  disableHeight?: boolean
}
