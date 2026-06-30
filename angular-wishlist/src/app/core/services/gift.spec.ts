import { TestBed } from '@angular/core/testing';
import { GiftService } from './gift';

describe('GiftService', () => {
  let service: GiftService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GiftService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});