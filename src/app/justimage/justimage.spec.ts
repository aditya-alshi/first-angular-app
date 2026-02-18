import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Justimage } from './justimage';

describe('Justimage', () => {
  let component: Justimage;
  let fixture: ComponentFixture<Justimage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Justimage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Justimage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
