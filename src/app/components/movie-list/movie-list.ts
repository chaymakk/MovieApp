import { Component, inject, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Movie } from '../../interfaces/movie';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  imports: [],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList implements OnInit{
  movieList:Movie[]=[]
  movieService = inject(MovieService)
  router=inject(Router)

  ngOnInit(): void {
    this.movieService.getMovieList().subscribe(
      Response => {this.movieList=Response.filter(movie=>movie.title.toUpperCase().includes(this.movieService.selectedMovie.toUpperCase()))}
    )
  } 
  navigateTo (id:number){
    this.router.navigate(['details',id])
  }
}
