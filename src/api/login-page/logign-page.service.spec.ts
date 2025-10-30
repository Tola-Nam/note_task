/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { LogignPageService } from './logign-page.service';

describe('Service: LogignPage', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LogignPageService]
    });
  });

  it('should ...', inject([LogignPageService], (service: LogignPageService) => {
    expect(service).toBeTruthy();
  }));
});
