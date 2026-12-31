import {
  BellIcon,
  LayersIcon,
  LayoutGridIcon,
  MousePointerClickIcon,
  TableIcon,
  TextCursorInputIcon,
  TypeIcon,
} from 'lucide-react-native';

import { accordionDoc } from './accordion/accordionDoc';
import { alertDialogDoc } from './alert-dialog/alertDialogDoc';
import { alertDoc } from './alert/alertDoc';
import { autocompleteDoc } from './autocomplete/autocompleteDoc';
import { avatarDoc } from './avatar/avatarDoc';
import { badgeDoc } from './badge/badgeDoc';
import { boxDoc } from './box/boxDoc';
import { buttonGroupDoc } from './button-group/buttonGroupDoc';
import { buttonDoc } from './button/buttonDoc';
import { cardDoc } from './card/cardDoc';
import { centerDoc } from './center/centerDoc';
import { checkboxDoc } from './checkbox/checkboxDoc';
import { confirmDoc } from './confirm/confirmDoc';
import { datatableDoc } from './datatable/datatableDoc';
import { dividerDoc } from './divider/dividerDoc';
import { drawerDoc } from './drawer/drawerDoc';
import { dropdownDoc } from './dropdown/dropdownDoc';
import { editableDoc } from './editable/editableDoc';
import { emptyStateDoc } from './empty-state/emptyStateDoc';
import { fileUploaderDoc } from './file-uploader/fileUploaderDoc';
import { gridDoc } from './grid/gridDoc';
import { headingDoc } from './heading/headingDoc';
import { hstackDoc } from './hstack/hstackDoc';
import { iconDoc } from './icon/iconDoc';
import { imageDoc } from './image/imageDoc';
import { inputDoc } from './input/inputDoc';
import { linkDoc } from './link/linkDoc';
import { loadingDoc } from './loading/loadingDoc';
import { modalDoc } from './modal/modalDoc';
import { navigationDoc } from './navigation/navigationDoc';
import { portalDoc } from './portal/portalDoc';
import { pressableDoc } from './pressable/pressableDoc';
import { progressDoc } from './progress/progressDoc';
import { quantityStepperDoc } from './quantity-stepper/quantityStepperDoc';
import { scrollViewDoc } from './scroll-view/scrollViewDoc';
import { selectDoc } from './select/selectDoc';
import { spinnerDoc } from './spinner/spinnerDoc';
import { statsDoc } from './stats/statsDoc';
import { stepperDoc } from './stepper/stepperDoc';
import { stickyFooterDoc } from './sticky-footer/stickyFooterDoc';
import { switchDoc } from './switch/switchDoc';
import { tabsDoc } from './tabs/tabsDoc';
import { textDoc } from './text/textDoc';
import { textareaDoc } from './textarea/textareaDoc';
import { toastDoc } from './toast/toastDoc';
import { tooltipDoc } from './tooltip/tooltipDoc';
import type { CatalogGroup, ComponentDoc } from './types';
import { vstackDoc } from './vstack/vstackDoc';

/** Documented components. `generate-api.cjs` reads their `folder`. */
export const docs: readonly ComponentDoc[] = [
  boxDoc,
  centerDoc,
  dividerDoc,
  gridDoc,
  hstackDoc,
  vstackDoc,
  scrollViewDoc,
  stickyFooterDoc,
  headingDoc,
  textDoc,
  avatarDoc,
  badgeDoc,
  cardDoc,
  iconDoc,
  imageDoc,
  statsDoc,
  buttonDoc,
  buttonGroupDoc,
  pressableDoc,
  linkDoc,
  dropdownDoc,
  tabsDoc,
  navigationDoc,
  accordionDoc,
  stepperDoc,
  inputDoc,
  selectDoc,
  checkboxDoc,
  switchDoc,
  textareaDoc,
  autocompleteDoc,
  fileUploaderDoc,
  alertDoc,
  emptyStateDoc,
  loadingDoc,
  progressDoc,
  spinnerDoc,
  toastDoc,
  tooltipDoc,
  alertDialogDoc,
  confirmDoc,
  drawerDoc,
  modalDoc,
  portalDoc,
  datatableDoc,
  editableDoc,
  quantityStepperDoc,
];

export function findDoc(slug: string | undefined) {
  return docs.find((doc) => doc.slug === slug);
}

const item = (name: string, slug: string) => ({ name, slug });

/**
 * Catalog of `components/ui` for the sidebar and the index. Undocumented
 * entries lead to a placeholder page.
 */
export const catalog: readonly CatalogGroup[] = [
  {
    title: 'Layout',
    icon: LayoutGridIcon,
    items: [
      item('Box', 'box'),
      item('Center', 'center'),
      item('Divider', 'divider'),
      item('Grid', 'grid'),
      item('HStack', 'hstack'),
      item('VStack', 'vstack'),
      item('ScrollView', 'scroll-view'),
      item('StickyFooter', 'sticky-footer'),
    ],
  },
  {
    title: 'Tipografia y contenido',
    icon: TypeIcon,
    items: [
      item('Heading', 'heading'),
      item('Text', 'text'),
      item('Avatar', 'avatar'),
      item('Badge', 'badge'),
      item('Card', 'card'),
      item('Icon', 'icon'),
      item('Image', 'image'),
      item('Stats', 'stats'),
    ],
  },
  {
    title: 'Acciones y navegacion',
    icon: MousePointerClickIcon,
    items: [
      item('Button', 'button'),
      item('ButtonGroup', 'button-group'),
      item('Pressable', 'pressable'),
      item('Link', 'link'),
      item('Dropdown', 'dropdown'),
      item('Tabs', 'tabs'),
      item('Navigation', 'navigation'),
      item('Accordion', 'accordion'),
      item('Stepper', 'stepper'),
    ],
  },
  {
    title: 'Formularios',
    icon: TextCursorInputIcon,
    items: [
      item('Input', 'input'),
      item('Select', 'select'),
      item('Checkbox', 'checkbox'),
      item('Switch', 'switch'),
      item('Textarea', 'textarea'),
      item('Autocomplete', 'autocomplete'),
      item('FileUploader', 'file-uploader'),
    ],
  },
  {
    title: 'Estados',
    icon: BellIcon,
    items: [
      item('Alert', 'alert'),
      item('EmptyState', 'empty-state'),
      item('Loading', 'loading'),
      item('Progress', 'progress'),
      item('Spinner', 'spinner'),
      item('Toast', 'toast'),
      item('Tooltip', 'tooltip'),
    ],
  },
  {
    title: 'Superposiciones',
    icon: LayersIcon,
    items: [
      item('AlertDialog', 'alert-dialog'),
      item('Confirm', 'confirm'),
      item('Drawer', 'drawer'),
      item('Modal', 'modal'),
      item('Portal', 'portal'),
    ],
  },
  {
    title: 'Datos',
    icon: TableIcon,
    items: [
      item('DataTable', 'datatable'),
      item('Editable', 'editable'),
      item('QuantityStepper', 'quantity-stepper'),
    ],
  },
];
