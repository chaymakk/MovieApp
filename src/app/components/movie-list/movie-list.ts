import { Component, inject, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';
import { Router } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
@Component({
  selector: 'app-movie-list',
  imports: [SearchBar],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit{

  private originalMovieList: Movie[] = []; 
  movieList: Movie[] = []; // La liste bindée au template

  movieService = inject(MovieService);
  router = inject(Router);

  ngOnInit(): void {
    
    this.movieService.getMovieList().subscribe((movies) => {
        this.originalMovieList = movies;
        
        // S'abonne au BehaviorSubject. Le BehaviorSubject émet immédiatement ('')
        this.movieService.selectedMovie$.subscribe((searchTerm) => {
            this.filterMovies(searchTerm);
        });
    });
  }

  filterMovies(searchTerm: string): void {
 
    if (!searchTerm || searchTerm.trim() === '') {
      this.movieList = [...this.originalMovieList];
      return;
    }

    const upperCaseSearchTerm = searchTerm.toUpperCase().trim();

    this.movieList = this.originalMovieList.filter((movie) =>
      movie.title.toUpperCase().includes(upperCaseSearchTerm)
    );
  }

  navigateTo(id: number) {
    this.router.navigate(['details', id]);
  }

}
