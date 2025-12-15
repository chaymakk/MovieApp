import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
import { Movie } from '../../interfaces/movie';

@Component({
  selector: 'app-wish-list',
  imports: [SearchBar],
  templateUrl: './wish-list.html',
  styleUrl: './wish-list.css',
})
export class WishList {

  wishlistDisplayed: Movie[] = []; 
  // La liste complète stockée dans le service sert de source
  private originalWishlist: Movie[] = []; 

  movieService = inject(MovieService);
 

  ngOnInit(): void {
    // 1. Charger la liste originale depuis le service (ici, c'est direct)
    this.originalWishlist = this.movieService.wishList;
    
    // 2. S'abonner au BehaviorSubject du terme de recherche
    this.movieService.selectedMovie$.subscribe((searchTerm) => {
      this.filterWishlist(searchTerm);
    });
  }

  filterWishlist(searchTerm: string): void {
    // Si le terme de recherche est vide, affiche la liste complète
    if (!searchTerm || searchTerm.trim() === '') {
      this.wishlistDisplayed = [...this.originalWishlist];
      return;
    }

    const upperCaseSearchTerm = searchTerm.toUpperCase().trim();

    this.wishlistDisplayed = this.originalWishlist.filter((movie) =>
      // Applique la même logique de filtrage sur la liste de souhaits
      movie.title.toUpperCase().includes(upperCaseSearchTerm)
    );
  }


  router=inject(Router)
  navigateTo (id:number){
    this.router.navigate(['details',id])
  }

}
