import { TestBed } from '@angular/core/testing';

import { TokenEnterceptor } from './token-enterceptor';

describe('TokenEnterceptor', () => {
  let service: TokenEnterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TokenEnterceptor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
