import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DashboardService } from '../dashboard-service';
import { Book } from '../../../model/book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'form.html',
})
export class Form {
  books: Book[] = [];
  formData: Partial<Book> = {
    title: '',
    description: ''
  };

  isEditMode = false;
  bookId: number | null = null;

  currentPage = 1;
    pageSize = 10;
    totalPages = 0;

  constructor(
    private bookService: DashboardService, 
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public router: Router) {}

    updatedPagedBooks() {
        this.totalPages = Math.ceil(this.books.length / this.pageSize);
        console.log('Total Books: ' + this.books.length);
        console.log('Total Pages: ' + this.totalPages);
        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        this.books = this.books.slice(startIndex, endIndex);
        }

    loadBooks() {
        console.log('loadbooks di panggil');

        this.bookService.getBooks().subscribe({
            next: (data) => {
                console.log('Data dari API: ', data);
                this.books = data;
                this.updatedPagedBooks();
                this.cdr.detectChanges();
            },
            error: (err) => console.error('Failed to fetch book', err)
        })
    }

    ngOnInit(): void {
      const idParam = this.route.snapshot.paramMap.get('id');
      if (idParam) {
        this.isEditMode = true;
        this.bookId = Number(idParam);
        this.bookService.getBookById(this.bookId).subscribe({
          next: (book) => { 
            this.formData = book;
            this.cdr.detectChanges();
          },
          error: () => alert('Gagal memuat data')
        })
      }
    }

    saveBook() {
      if (this.isEditMode && this.bookId) {
          this.bookService.updateBook(this.bookId, this.formData).subscribe({
            next: () => {
              alert('Buku berhasil diperbarui');
              this.router.navigate(['/dashboard']);
            },
            error: (err) => alert('Gagal memperbarui buku: ' + err.message)
          });
      } else {
        this.bookService.createBook(this.formData).subscribe({
          next:() => {
            alert('Buku berhasil ditambahkan');
            this.router.navigate(['/dashboard']);
          },
          error: (err) => alert('Gagal menambahkan buku: ' + err.message) 
        });
      }
    }

    cancel() {
      this.router.navigate(['/dashboard']);
    }
  }
