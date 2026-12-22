import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Estilo } from './estilo';

describe('Estilo', () => {
  let component: Estilo;
  let fixture: ComponentFixture<Estilo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Estilo],
    }).compileComponents();

    fixture = TestBed.createComponent(Estilo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
