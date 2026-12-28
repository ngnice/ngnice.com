import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'example-if',
    templateUrl: './if.component.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'live-example'
    }
})
export class AppIfComponent {
    found = false;

    findCat() {
        this.found = true;
    }
}
