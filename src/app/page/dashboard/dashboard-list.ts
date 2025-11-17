import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Book } from '../../model/book';
import { DashboardService } from './dashboard-service';
import { DatePipe, NgFor } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TruncatePipe } from '../../pipe/truncate-pipe';
import { Modal } from 'flowbite';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, DatePipe, RouterLink, TruncatePipe],
  templateUrl: 'dashboard-list.html',
})
export class DashboardList implements OnInit, AfterViewInit {
  // Books var
  books: Book[] = [];
  pagedBooks: Book[] = [];

  // Pagination var
  currentPages = 1;
  pageSize = 10;
  totalPages = 0;

  // Modal var
  modalInstance: any;
  selectedBook: any = null;

  constructor(
    private router: Router,
    private bookService: DashboardService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('Dashboardlist initialized');
    const token = localStorage.getItem('token');

    if (token) {
      this.loadBooks();
    } else {
      console.warn('Token tidak ditemukan. Redirect to login...');
    }
  }

  // List
  loadBooks() {
    console.log('loadbooks dipanggil');
    this.bookService.getBooks().subscribe({
      next: (data) => {
        console.log('DATA API', data);
        this.books = data;

        this.updatedPagedBooks();
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to fetch books', err),
    });
  }

  // Button
  updatedPagedBooks() {
    this.totalPages = Math.ceil(this.books.length / this.pageSize);

    const start = (this.currentPages - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.pagedBooks = this.books.slice(start, end);
  }

  deleteBook(id: number) {
    if (confirm('Are you sure?')) {
      this.bookService.deleteBook(id).subscribe(() => {
        this.books = this.books.filter((b) => b.id !== id);
        this.updatedPagedBooks();
      });
    }
  }

  // Pagination
  nextPage() {
    if (this.currentPages < this.totalPages) {
      this.currentPages++;
      this.updatedPagedBooks();
    }
  }

  prevPage() {
    if (this.currentPages > 1) {
      this.currentPages--;
      this.updatedPagedBooks();
    }
  }

  // Modal
  ngAfterViewInit(): void {
    setTimeout(() => {
      const modalEl = document.getElementById('medium-modal');
      if (modalEl) {
        this.modalInstance = new Modal(modalEl, {
          backdrop: 'dynamic',
          closable: true,
        });
      }
    }, 0);
  }

  openDetail(book: any) {
    this.selectedBook = book;

    document.body.classList.remove('overflow-hidden', 'pointer-events-none');
    if (!this.modalInstance) {
        console.warn('Modal belum Terinitialized');
        return;
    }

    this.modalInstance.show();
    }

    closeModal() {
        if (this.modalInstance) {
            this.modalInstance.hide();
        }

        document.body.classList.remove(
            'overflow-hidden',
            'pointer-events-none'
        );
    }

  openEdit(id: string) {
    this.closeModal();
    this.router.navigate(['/dashboard/edit', id]);
    }
}
