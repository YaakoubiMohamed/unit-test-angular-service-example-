import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App); // creer un component App
    const app = fixture.componentInstance; // recuperer l'instance de App
    expect(app).toBeTruthy(); // verifier que l'instance est bien cree
  });


  /*
  le 3 AAA (Arrange, Act, Assert)
  Arrange : preparer le test (creer les objets, initialiser les variables, etc.)
  Act : executer le code a tester
  Assert : verifier que le resultat est conforme aux attentes
  */

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('unit-test');
  });
});
