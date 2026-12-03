import React from 'react';
import { config, fields, singleton, collection } from '@keystatic/core';
import { ICON_SELECT_OPTIONS } from './src/lib/icons';

const isProd = typeof import.meta !== 'undefined' && (import.meta as any).env?.PROD;

const iconField = (defaultValue = 'star') =>
  fields.select({
    label: 'Ikon',
    options: ICON_SELECT_OPTIONS,
    defaultValue,
  });

const imgField = (label: string, subdir = 'uploads') =>
  fields.image({
    label,
    directory: `public/assets/${subdir}`,
    publicPath: `/assets/${subdir}/`,
  });

const pdfField = (label: string) =>
  fields.file({
    label,
    directory: 'public/assets/docs',
    publicPath: '/assets/docs/',
  });

export default config({
  storage: isProd
    ? {
        kind: 'github',
        repo: 'diyoadisuta/smk-itaba-gedangan',
      }
    : {
        kind: 'local',
      },

  ui: {
    brand: {
      name: 'CMS SMK ITABA',
      mark: () =>
        React.createElement('img', {
          src: '/assets/img/logo-itaba-256.png',
          alt: 'Logo SMK ITABA',
          style: { width: 28, height: 28, borderRadius: 6, objectFit: 'contain' },
        }),
    },
    navigation: {
      'Pengaturan & Halaman': [
        'identitas',
        'beranda',
        'profil',
        'programPage',
        'galeriPage',
        'sambutanPage',
        'kontakPage',
        'spmb',
      ],
      'Daftar Konten': [
        'program',
        'guru',
        'prestasi',
        'prestasiKategori',
        'dokumentasi',
        'dokumentasiKategori',
        'album',
      ],
    },
  },

  singletons: {
    identitas: singleton({
      label: 'Identitas & Kontak',
      path: 'src/content/identitas',
      format: { data: 'json' },
      schema: {
        site_name: fields.text({ label: 'Nama singkat sekolah' }),
        site_fullname: fields.text({ label: 'Nama resmi sekolah' }),
        site_location: fields.text({ label: 'Lokasi singkat (di bawah logo)' }),
        tagline: fields.text({ label: 'Slogan' }),
        npsn: fields.text({ label: 'NPSN' }),
        tahun_berdiri: fields.text({ label: 'Tahun berdiri' }),
        yayasan: fields.text({ label: 'Yayasan penaung' }),
        logo: imgField('Logo sekolah', 'img'),
        footer_about: fields.text({ label: 'Deskripsi singkat di footer', multiline: true }),
        topbar_address: fields.text({ label: 'Alamat singkat (bar atas)' }),
        address: fields.text({ label: 'Alamat lengkap', multiline: true }),
        email: fields.text({ label: 'Email resmi' }),
        whatsapp: fields.text({ label: 'Nomor WhatsApp / telepon (opsional)' }),
        maps_query: fields.text({ label: 'Kata kunci lokasi Google Maps' }),
        instagram_url: fields.url({ label: 'Link Instagram' }),
        instagram_handle: fields.text({ label: 'Nama akun Instagram' }),
        facebook_url: fields.url({ label: 'Link Facebook' }),
        facebook_name: fields.text({ label: 'Nama halaman Facebook' }),
        tiktok_url: fields.url({ label: 'Link TikTok' }),
        tiktok_handle: fields.text({ label: 'Nama akun TikTok' }),
        youtube_url: fields.url({ label: 'Link video profil YouTube' }),
        spmb_label: fields.text({ label: 'Label menu SPMB' }),
        spmb_tahun: fields.text({ label: 'Tahun ajaran SPMB' }),
        spmb_form_url: fields.url({ label: 'Link formulir pendaftaran online' }),
      },
    }),

    beranda: singleton({
      label: 'Beranda',
      path: 'src/content/beranda',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_image: imgField('Foto latar hero', 'img'),
        hero_eyebrow: fields.text({ label: 'Hero: label kecil' }),
        hero_title: fields.text({ label: 'Hero: judul utama (boleh <br> & <em>)' }),
        hero_lede: fields.text({ label: 'Hero: paragraf pembuka', multiline: true }),
        hero_values: fields.array(fields.text({ label: 'Nilai' }), {
          label: 'Hero: nilai sekolah',
          itemLabel: (p) => p.value || 'Nilai',
        }),
        hero_card_title: fields.text({ label: 'Kartu SPMB: judul' }),
        hero_card_subtitle: fields.text({ label: 'Kartu SPMB: subjudul' }),
        stats: fields.array(
          fields.object({
            value: fields.text({ label: 'Angka / judul' }),
            label: fields.text({ label: 'Keterangan' }),
            accent: fields.checkbox({ label: 'Sorot warna hijau muda' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Statistik Sekilas', itemLabel: (p) => p.fields.value.value || 'Statistik' }
        ),
        tentang_image: imgField('Tentang kami: foto', 'img'),
        tentang_tag: fields.text({ label: 'Tentang kami: label foto' }),
        tentang_eyebrow: fields.text({ label: 'Tentang kami: label kecil' }),
        tentang_title: fields.text({ label: 'Tentang kami: judul' }),
        tentang_lead: fields.text({ label: 'Tentang kami: paragraf utama', multiline: true }),
        tentang_text: fields.text({ label: 'Tentang kami: paragraf lanjutan', multiline: true }),
        program_eyebrow: fields.text({ label: 'Program: label kecil' }),
        program_title: fields.text({ label: 'Program: judul' }),
        program_text: fields.text({ label: 'Program: pengantar', multiline: true }),
        fasilitas_eyebrow: fields.text({ label: 'Fasilitas & Ekskul: label kecil' }),
        fasilitas_title: fields.text({ label: 'Fasilitas & Ekskul: judul' }),
        fasilitas_text: fields.text({ label: 'Fasilitas & Ekskul: pengantar', multiline: true }),
        fas_card_badge: fields.text({ label: 'Kartu fasilitas: label' }),
        fas_card_title: fields.text({ label: 'Kartu fasilitas: judul' }),
        fas_card_text: fields.text({ label: 'Kartu fasilitas: teks', multiline: true }),
        eks_card_badge: fields.text({ label: 'Kartu ekskul: label' }),
        eks_card_title: fields.text({ label: 'Kartu ekskul: judul' }),
        eks_card_text: fields.text({ label: 'Kartu ekskul: teks', multiline: true }),
        sambutan_eyebrow: fields.text({ label: 'Sambutan: label kecil' }),
        sambutan_quote: fields.text({ label: 'Sambutan: kutipan singkat', multiline: true }),
        video_eyebrow: fields.text({ label: 'Video & Prestasi: label kecil' }),
        video_title: fields.text({ label: 'Video & Prestasi: judul' }),
        video_text: fields.text({ label: 'Video & Prestasi: pengantar', multiline: true }),
        video_label: fields.text({ label: 'Label pada video' }),
        cta_eyebrow: fields.text({ label: 'CTA SPMB: label kecil' }),
        cta_title: fields.text({ label: 'CTA SPMB: judul' }),
        cta_text: fields.text({ label: 'CTA SPMB: pengantar', multiline: true }),
      },
    }),

    profil: singleton({
      label: 'Profil Sekolah',
      path: 'src/content/profil',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_image: imgField('Foto latar', 'img'),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        tentang_eyebrow: fields.text({ label: 'Tentang: label kecil' }),
        tentang_title: fields.text({ label: 'Tentang: judul' }),
        tentang_lead: fields.text({ label: 'Tentang: paragraf utama', multiline: true }),
        tentang_body: fields.text({ label: 'Tentang: paragraf lanjutan (pisahkan baris kosong)', multiline: true }),
        fact_caption: fields.text({ label: 'Keterangan tahun berdiri' }),
        fakta: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            nilai: fields.text({ label: 'Isi' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Fakta Sekolah', itemLabel: (p) => p.fields.label.value || 'Fakta' }
        ),
        pembiasaan_eyebrow: fields.text({ label: 'Pembiasaan: label kecil' }),
        pembiasaan_title: fields.text({ label: 'Pembiasaan: judul' }),
        pembiasaan_text: fields.text({ label: 'Pembiasaan: pengantar', multiline: true }),
        rutinitas: fields.array(
          fields.object({
            waktu: fields.text({ label: 'Waktu' }),
            judul: fields.text({ label: 'Nama kegiatan' }),
            deskripsi: fields.text({ label: 'Deskripsi', multiline: true }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Daftar Pembiasaan Pagi', itemLabel: (p) => p.fields.judul.value || 'Kegiatan' }
        ),
        nilai_eyebrow: fields.text({ label: 'Nilai: label kecil' }),
        nilai_title: fields.text({ label: 'Nilai: judul' }),
        nilai_text: fields.text({ label: 'Nilai: pengantar', multiline: true }),
        nilai: fields.array(
          fields.object({
            judul: fields.text({ label: 'Judul' }),
            icon: iconField('star'),
            deskripsi: fields.text({ label: 'Deskripsi', multiline: true }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Daftar Nilai Utama', itemLabel: (p) => p.fields.judul.value || 'Nilai' }
        ),
        fasilitas_eyebrow: fields.text({ label: 'Fasilitas: label kecil' }),
        fasilitas_title: fields.text({ label: 'Fasilitas: judul' }),
        fasilitas_text: fields.text({ label: 'Fasilitas: pengantar', multiline: true }),
        fasilitas_badge_big: fields.text({ label: 'Lencana gedung: teks besar' }),
        fasilitas_badge_small: fields.text({ label: 'Lencana gedung: teks kecil' }),
        fasilitas_lead: fields.text({ label: 'Paragraf gedung', multiline: true }),
        fasilitas: fields.array(
          fields.object({
            nama: fields.text({ label: 'Nama fasilitas' }),
            keterangan: fields.text({ label: 'Keterangan singkat' }),
            icon: iconField('building'),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Daftar Fasilitas (14+)', itemLabel: (p) => p.fields.nama.value || 'Fasilitas' }
        ),
        ekskul_eyebrow: fields.text({ label: 'Ekskul: label kecil' }),
        ekskul_title: fields.text({ label: 'Ekskul: judul' }),
        ekskul_text: fields.text({ label: 'Ekskul: pengantar', multiline: true }),
        ekskul: fields.array(
          fields.object({
            judul: fields.text({ label: 'Nama kategori' }),
            subjudul: fields.text({ label: 'Keterangan' }),
            icon: iconField('star'),
            aksen: fields.checkbox({ label: 'Ikon hijau muda' }),
            daftar: fields.array(
              fields.object({
                nama: fields.text({ label: 'Nama ekskul' }),
                tag: fields.text({ label: 'Tag' }),
              }),
              { label: 'Daftar ekskul', itemLabel: (p) => p.fields.nama.value || 'Ekskul' }
            ),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Kategori Ekskul & Komunitas', itemLabel: (p) => p.fields.judul.value || 'Kategori' }
        ),
        sejarah_image: imgField('Sejarah: foto', 'img'),
        sejarah_tag: fields.text({ label: 'Sejarah: label foto' }),
        sejarah_eyebrow: fields.text({ label: 'Sejarah: label kecil' }),
        sejarah_title: fields.text({ label: 'Sejarah: judul' }),
        sejarah_body: fields.text({ label: 'Sejarah: isi', multiline: true }),
        sejarah_quote: fields.text({ label: 'Sejarah: kutipan motto' }),
        marquee: fields.array(fields.text({ label: 'Kata' }), {
          label: 'Teks berjalan (marquee)',
          itemLabel: (p) => p.value || 'Kata',
        }),
      },
    }),

    programPage: singleton({
      label: 'Halaman Program Keahlian',
      path: 'src/content/program-page',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        cta_eyebrow: fields.text({ label: 'CTA SPMB: label kecil' }),
        cta_title: fields.text({ label: 'CTA SPMB: judul' }),
        cta_text: fields.text({ label: 'CTA SPMB: pengantar', multiline: true }),
      },
    }),

    galeriPage: singleton({
      label: 'Halaman Galeri & Prestasi',
      path: 'src/content/galeri-page',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        video_eyebrow: fields.text({ label: 'Video: label kecil' }),
        video_title: fields.text({ label: 'Video: judul' }),
        video_text: fields.text({ label: 'Video: pengantar', multiline: true }),
        video_points: fields.array(fields.text({ label: 'Poin' }), {
          label: 'Poin isi video',
          itemLabel: (p) => p.value || 'Poin',
        }),
        video_label: fields.text({ label: 'Label pada video' }),
        video_sublabel: fields.text({ label: 'Sub-label pada video' }),
        prestasi_eyebrow: fields.text({ label: 'Prestasi: label kecil' }),
        prestasi_title: fields.text({ label: 'Prestasi: judul' }),
        prestasi_text: fields.text({ label: 'Prestasi: pengantar', multiline: true }),
        prestasi_mascot: imgField('Gambar maskot', 'img'),
        prestasi_all_label: fields.text({ label: 'Label tombol filter semua prestasi' }),
        prestasi_stats: fields.array(
          fields.object({
            value: fields.text({ label: 'Angka / judul' }),
            label: fields.text({ label: 'Keterangan' }),
            accent: fields.checkbox({ label: 'Sorot warna' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Ringkasan Statistik Prestasi', itemLabel: (p) => p.fields.value.value || 'Stat' }
        ),
        champion_eyebrow: fields.text({ label: 'Wajah juara: label kecil' }),
        champion_title: fields.text({ label: 'Wajah juara: judul' }),
        champion_text: fields.text({ label: 'Wajah juara: pengantar', multiline: true }),
        potret_juara: fields.array(
          fields.object({
            foto: imgField('Foto', 'img/prestasi'),
            caption: fields.text({ label: 'Keterangan' }),
            alt: fields.text({ label: 'Deskripsi foto (alt)' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Potret Wajah Juara', itemLabel: (p) => p.fields.caption.value || 'Potret' }
        ),
        dok_eyebrow: fields.text({ label: 'Dokumentasi: label kecil' }),
        dok_title: fields.text({ label: 'Dokumentasi: judul' }),
        dok_text: fields.text({ label: 'Dokumentasi: pengantar', multiline: true }),
        dok_all_label: fields.text({ label: 'Label tombol filter semua dokumentasi' }),
        album_eyebrow: fields.text({ label: 'Album: label kecil' }),
        album_title: fields.text({ label: 'Album: judul' }),
        album_text: fields.text({ label: 'Album: pengantar', multiline: true }),
      },
    }),

    sambutanPage: singleton({
      label: 'Sambutan Kepala Sekolah',
      path: 'src/content/sambutan-page',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        kepsek_nama: fields.text({ label: 'Nama kepala sekolah' }),
        kepsek_jabatan: fields.text({ label: 'Jabatan' }),
        kepsek_label: fields.text({ label: 'Label pada foto' }),
        kepsek_foto: imgField('Foto kepala sekolah', 'img'),
        sambutan_eyebrow: fields.text({ label: 'Sambutan: label kecil' }),
        sambutan_title: fields.text({ label: 'Sambutan: judul' }),
        sambutan_quote: fields.text({ label: 'Kutipan pembuka', multiline: true }),
        sambutan_body: fields.text({ label: 'Isi sambutan lanjutan', multiline: true }),
        pendidik_eyebrow: fields.text({ label: 'Pendidik: label kecil' }),
        pendidik_title: fields.text({ label: 'Pendidik: judul' }),
        pendidik_text: fields.text({ label: 'Pendidik: pengantar', multiline: true }),
      },
    }),

    kontakPage: singleton({
      label: 'Halaman Kontak',
      path: 'src/content/kontak-page',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        cta_eyebrow: fields.text({ label: 'CTA SPMB: label kecil' }),
        cta_title: fields.text({ label: 'CTA SPMB: judul' }),
        cta_text: fields.text({ label: 'CTA SPMB: pengantar', multiline: true }),
      },
    }),

    spmb: singleton({
      label: 'SPMB (Penerimaan Siswa Baru)',
      path: 'src/content/spmb',
      format: { data: 'json' },
      schema: {
        meta_title: fields.text({ label: 'Judul tab browser (SEO)' }),
        meta_description: fields.text({ label: 'Deskripsi Google (SEO)', multiline: true }),
        hero_watermark: fields.text({ label: 'Watermark latar' }),
        hero_eyebrow: fields.text({ label: 'Label kecil' }),
        hero_title: fields.text({ label: 'Judul halaman' }),
        hero_text: fields.text({ label: 'Paragraf pembuka', multiline: true }),
        hero_button: fields.text({ label: 'Teks tombol formulir' }),
        badge_image: imgField('Gambar lencana SPMB', 'img'),
        jadwal_eyebrow: fields.text({ label: 'Jadwal: label kecil' }),
        jadwal_title: fields.text({ label: 'Jadwal: judul' }),
        jadwal_text: fields.text({ label: 'Jadwal: pengantar', multiline: true }),
        jadwal_jam: fields.text({ label: 'Hari & jam pelayanan' }),
        jadwal_catatan: fields.text({ label: 'Catatan kuota pendaftaran' }),
        gelombang: fields.array(
          fields.object({
            label: fields.text({ label: 'Nama gelombang' }),
            tanggal: fields.text({ label: 'Periode pendaftaran' }),
            testing: fields.text({ label: 'Jadwal testing' }),
            daftar_ulang: fields.text({ label: 'Jadwal daftar ulang' }),
            keterangan: fields.text({ label: 'Keterangan singkat' }),
            featured: fields.checkbox({ label: 'Sorot (kartu gelap)' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Gelombang SPMB', itemLabel: (p) => p.fields.label.value || 'Gelombang' }
        ),
        biaya_eyebrow: fields.text({ label: 'Biaya: label kecil' }),
        biaya_title: fields.text({ label: 'Biaya: judul' }),
        biaya_text: fields.text({ label: 'Biaya: pengantar', multiline: true }),
        biaya: fields.array(
          fields.object({
            item: fields.text({ label: 'Komponen biaya' }),
            nominal: fields.text({ label: 'Nominal' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Rincian Biaya SPMB', itemLabel: (p) => p.fields.item.value || 'Biaya' }
        ),
        biaya_cakupan: fields.text({ label: 'Keterangan cakupan biaya', multiline: true }),
        biaya_spp: fields.text({ label: 'Catatan SPP', multiline: true }),
        unggulan_eyebrow: fields.text({ label: 'Unggulan: label kecil' }),
        unggulan_title: fields.text({ label: 'Unggulan: judul' }),
        unggulan_text: fields.text({ label: 'Unggulan: pengantar', multiline: true }),
        beasiswa_judul: fields.text({ label: 'Kartu beasiswa: judul' }),
        beasiswa_sub: fields.text({ label: 'Kartu beasiswa: subjudul' }),
        beasiswa_list: fields.array(fields.text({ label: 'Beasiswa' }), {
          label: 'Daftar beasiswa',
          itemLabel: (p) => p.value || 'Beasiswa',
        }),
        prog_unggulan_judul: fields.text({ label: 'Kartu program unggulan: judul' }),
        prog_unggulan_sub: fields.text({ label: 'Kartu program unggulan: subjudul' }),
        prog_unggulan_list: fields.array(fields.text({ label: 'Program' }), {
          label: 'Daftar program unggulan',
          itemLabel: (p) => p.value || 'Program',
        }),
        syarat_eyebrow: fields.text({ label: 'Persyaratan: label kecil' }),
        syarat_title: fields.text({ label: 'Persyaratan: judul' }),
        syarat_text: fields.text({ label: 'Persyaratan: pengantar', multiline: true }),
        syarat: fields.array(
          fields.object({
            teks: fields.text({ label: 'Persyaratan' }),
            tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
          }),
          { label: 'Daftar Persyaratan SPMB', itemLabel: (p) => p.fields.teks.value || 'Syarat' }
        ),
        brosur_eyebrow: fields.text({ label: 'Brosur: label kecil' }),
        brosur_title: fields.text({ label: 'Brosur: judul' }),
        brosur_text: fields.text({ label: 'Brosur: pengantar', multiline: true }),
        brosur_img1: imgField('Gambar brosur halaman 1', 'img'),
        brosur_img2: imgField('Gambar brosur halaman 2', 'img'),
        brosur_file: pdfField('File PDF brosur'),
        brosur_btn: fields.text({ label: 'Teks tombol unduh brosur' }),
        daftar_eyebrow: fields.text({ label: 'QR Code: label kecil' }),
        daftar_title: fields.text({ label: 'QR Code: judul' }),
        daftar_text: fields.text({ label: 'QR Code: pengantar', multiline: true }),
        qr_form: imgField('QR Formulir Online', 'img'),
        qr_form_label: fields.text({ label: 'QR Formulir: label' }),
        qr_form_title: fields.text({ label: 'QR Formulir: judul' }),
        qr_admin: imgField('QR WA Admin SPMB', 'img'),
        qr_admin_label: fields.text({ label: 'QR Admin: label' }),
        qr_admin_title: fields.text({ label: 'QR Admin: judul' }),
        qr_admin_text: fields.text({ label: 'QR Admin: keterangan' }),
        lokasi_eyebrow: fields.text({ label: 'Sekretariat: label kecil' }),
        lokasi_title: fields.text({ label: 'Sekretariat: judul' }),
        ketua_panitia: fields.text({ label: 'Ketua panitia' }),
        lokasi_note: fields.text({ label: 'Catatan sekretariat' }),
      },
    }),
  },

  collections: {
    program: collection({
      label: 'Program Keahlian',
      slugField: 'nama',
      path: 'src/content/program/*',
      format: { data: 'json' },
      schema: {
        nama: fields.slug({ name: { label: 'Nama program' } }),
        singkatan: fields.text({ label: 'Singkatan (contoh: DKV)' }),
        kode: fields.text({ label: 'Label kode (contoh: 01 / KREATIF DIGITAL)' }),
        gaya: fields.select({
          label: 'Warna kartu',
          options: [
            { label: 'Hijau tua (DKV)', value: 'dkv' },
            { label: 'Abu gelap (TKR)', value: 'tkr' },
          ],
          defaultValue: 'dkv',
        }),
        icon: iconField('star'),
        simbol: fields.text({ label: 'Simbol dekoratif (1 karakter)', defaultValue: '✳' }),
        tagline: fields.text({ label: 'Slogan program' }),
        ringkasan: fields.text({ label: 'Ringkasan (Beranda)', multiline: true }),
        deskripsi: fields.text({ label: 'Deskripsi utama', multiline: true }),
        kompetensi: fields.array(fields.text({ label: 'Kompetensi' }), {
          label: 'Kompetensi yang dipelajari',
          itemLabel: (p) => p.value || 'Kompetensi',
        }),
        peluang: fields.array(fields.text({ label: 'Peluang kerja' }), {
          label: 'Peluang kerja',
          itemLabel: (p) => p.value || 'Peluang',
        }),
        peluang_kuliah: fields.array(fields.text({ label: 'Program studi' }), {
          label: 'Peluang kuliah & studi lanjut',
          itemLabel: (p) => p.value || 'Prodi',
        }),
        mitra_iduka: fields.array(fields.text({ label: 'Nama mitra' }), {
          label: 'Mitra IDUKA / industri',
          itemLabel: (p) => p.value || 'Mitra',
        }),
        highlight_judul: fields.text({ label: 'Kotak sorotan: judul' }),
        highlight_teks: fields.text({ label: 'Kotak sorotan: isi', multiline: true }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan di website', defaultValue: true }),
      },
    }),

    guru: collection({
      label: 'Pendidik & Tendik',
      slugField: 'nama',
      path: 'src/content/guru/*',
      format: { data: 'json' },
      schema: {
        nama: fields.slug({ name: { label: 'Nama lengkap & gelar' } }),
        jabatan: fields.text({ label: 'Jabatan' }),
        foto: imgField('Foto potret', 'img'),
        pesan: fields.text({ label: 'Pesan / kutipan', multiline: true }),
        featured: fields.checkbox({ label: 'Sorot label hijau muda' }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan di website', defaultValue: true }),
      },
    }),

    prestasiKategori: collection({
      label: 'Kategori Prestasi',
      slugField: 'label',
      path: 'src/content/prestasi-kategori/*',
      format: { data: 'json' },
      schema: {
        label: fields.slug({ name: { label: 'Nama kategori' } }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
      },
    }),

    prestasi: collection({
      label: 'Prestasi Siswa',
      slugField: 'judul',
      path: 'src/content/prestasi/*',
      format: { data: 'json' },
      schema: {
        judul: fields.slug({ name: { label: 'Nama lomba / prestasi' } }),
        kategori: fields.relationship({ label: 'Kategori', collection: 'prestasiKategori' }),
        peringkat: fields.text({ label: 'Peringkat (boleh pakai emoji)' }),
        gaya_peringkat: fields.select({
          label: 'Warna label peringkat',
          options: [
            { label: 'Hijau (standar)', value: '' },
            { label: 'Emas', value: 'gold' },
            { label: 'Perak', value: 'silver' },
            { label: 'Perunggu', value: 'bronze' },
          ],
          defaultValue: '',
        }),
        meta: fields.text({ label: 'Tingkat & waktu' }),
        deskripsi: fields.text({ label: 'Deskripsi', multiline: true }),
        tags: fields.array(fields.text({ label: 'Tag' }), {
          label: 'Tag',
          itemLabel: (p) => p.value || 'Tag',
        }),
        foto: imgField('Foto utama', 'img/prestasi'),
        alt: fields.text({ label: 'Deskripsi foto (alt)' }),
        caption: fields.text({ label: 'Keterangan saat diperbesar' }),
        posisi: fields.select({
          label: 'Fokus foto (opsional)',
          options: [
            { label: 'Tengah', value: '' },
            { label: 'Atas', value: 'center 20%' },
            { label: 'Tengah-atas', value: 'center 45%' },
            { label: 'Tengah-bawah', value: 'center 62%' },
            { label: 'Bawah', value: 'center 85%' },
          ],
          defaultValue: '',
        }),
        foto2: imgField('Foto tambahan (opsional)', 'img/prestasi'),
        caption2: fields.text({ label: 'Keterangan foto tambahan' }),
        featured: fields.checkbox({ label: 'Kartu besar (sorotan utama)' }),
        beranda: fields.checkbox({ label: 'Tampilkan di Beranda (maks. 3)' }),
        beranda_label: fields.text({ label: 'Beranda: label kecil' }),
        beranda_judul: fields.text({ label: 'Beranda: judul singkat' }),
        beranda_sub: fields.text({ label: 'Beranda: keterangan' }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan di website', defaultValue: true }),
      },
    }),

    dokumentasiKategori: collection({
      label: 'Kategori Dokumentasi',
      slugField: 'label',
      path: 'src/content/dokumentasi-kategori/*',
      format: { data: 'json' },
      schema: {
        label: fields.slug({ name: { label: 'Nama kategori' } }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan', defaultValue: true }),
      },
    }),

    dokumentasi: collection({
      label: 'Dokumentasi Kegiatan',
      slugField: 'judul',
      path: 'src/content/dokumentasi/*',
      format: { data: 'json' },
      schema: {
        judul: fields.slug({ name: { label: 'Judul' } }),
        kategori: fields.relationship({ label: 'Kategori', collection: 'dokumentasiKategori' }),
        label: fields.text({ label: 'Label kecil' }),
        foto: imgField('Foto', 'img/dokumentasi'),
        caption: fields.text({ label: 'Keterangan saat diperbesar' }),
        alt: fields.text({ label: 'Deskripsi foto (alt)' }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan di website', defaultValue: true }),
      },
    }),

    album: collection({
      label: 'Album Google Drive',
      slugField: 'judul',
      path: 'src/content/album/*',
      format: { data: 'json' },
      schema: {
        judul: fields.slug({ name: { label: 'Nama album' } }),
        ikon: fields.text({ label: 'Ikon emoji', defaultValue: '📁' }),
        keterangan: fields.text({ label: 'Keterangan' }),
        url: fields.url({ label: 'Link Google Drive' }),
        urutan: fields.integer({ label: 'Urutan tampil', defaultValue: 10 }),
        tampil: fields.checkbox({ label: 'Tampilkan di website', defaultValue: true }),
      },
    }),
  },
});
