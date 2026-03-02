import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { auth, firestore, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, doc, setDoc } from '../../firebase-config';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  usuario: any = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    onAuthStateChanged(auth, (user) => {
      this.usuario = user;
      this.cdr.detectChanges();
    });
  }

  async loginComGoogle() {
    const provider = new GoogleAuthProvider();
    try {
      const credencial = await signInWithPopup(auth, provider);
      const user = credencial.user;
      
      const userRef = doc(firestore, `usuarios/${user.uid}`);
      await setDoc(userRef, {
        nome: user.displayName,
        email: user.email,
        ultimoLogin: new Date()
      }, { merge: true });

    } catch (erro) {
      console.error('Erro ao fazer login:', erro);
    }
  }

  logout() {
    signOut(auth);
  }
}