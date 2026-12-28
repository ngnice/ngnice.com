import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'example-hello',
    templateUrl: './hello-angular.component.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        class: 'live-example'
    }
})
export class AppHelloComponent {
    message = 'Hello Angular!';
}
