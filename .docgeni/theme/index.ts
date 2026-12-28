import { defineTheme } from '@docgeni/template';
import { NgniceLayout } from './ngnice-layout.component';

export default defineTheme({
    name: 'ngnice',
    extends: 'angular',
    styles: ['./styles.scss'],
    layout: NgniceLayout,
});
