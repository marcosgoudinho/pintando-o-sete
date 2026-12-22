import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OccasionCard } from './occasion-card';

describe('OccasionCard', () => {
  let component: OccasionCard;
  let fixture: ComponentFixture<OccasionCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OccasionCard],
    }).compileComponents();

    fixture = TestBed.createComponent(OccasionCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
