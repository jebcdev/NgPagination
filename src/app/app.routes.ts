import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        title: 'Posts',
        path: '',
        loadComponent:()=>import("@app/layout/layout"),
        children:[
            {
                title: 'Home',
                path: '',
                loadComponent: () => import('@app/pages/index/index-page')
                
            }
        ]

    }
];
