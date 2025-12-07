import { Component, inject } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-wish-list',
  imports: [],
  templateUrl: './wish-list.html',
  styleUrl: './wish-list.css',
})
export class WishList {
  movieService=inject(MovieService)
  wishlist=this.movieService.wishList
  router=inject(Router)
  navigateTo (id:number){
    this.router.navigate(['details',id])
  }

}
