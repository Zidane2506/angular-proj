import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../../model/book';

@Injectable({
    providedIn: 'root'
})

export class DashboardService {
    private apiUrl = 'https://localhost:7239/api/Book';
    
    constructor(private http: HttpClient) {}

    getBooks(): Observable<Book[]> {
        const token = localStorage.getItem('token');
        console.log('[DashboardService] Token dikirim ke backend: ', token);

        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });

        const request = this.http.get<Book[]>(this.apiUrl, { headers });

        request.subscribe({
            next: (data) => console.log('[DashboardService] Data diterima dari API: ', data),
            error: (err) => console.error('[DashboardService] Gagal fetch data', err)
        });

        return request;
    }


    getBookById(id: number): Observable<Book> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
        return this.http.get<Book>(`${this.apiUrl}/${id}`, { headers });
    }

    createBook(book: Partial<Book>): Observable<Book> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
        return this.http.post<Book>(this.apiUrl, book, { headers });
    }

    updateBook(id: number, book: Partial<Book>): Observable<void> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
        return this.http.put<void>(`${this.apiUrl}/${id}`, book, { headers });
    }

    deleteBook(id: number): Observable<void> {
        const token = localStorage.getItem('token');
        const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`
        });
        return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers })
    }
}
