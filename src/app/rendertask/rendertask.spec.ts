import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rendertask } from './rendertask';

describe('Rendertask', () => {
  let component: Rendertask;
  let fixture: ComponentFixture<Rendertask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rendertask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rendertask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
