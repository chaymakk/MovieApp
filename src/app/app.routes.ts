import { Routes } from '@angular/router';
import { MovieList } from './components/movie-list/movie-list';
import { MovieCard } from './components/movie-card/movie-card';
import { WishList } from './components/wish-list/wish-list';

export const routes: Routes = [
    {path:'',component:MovieList},
    {path:'wishList',component:WishList},
     {path:'details/:id',component:MovieCard},
    {path:'**',component:MovieList}

];
