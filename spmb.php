<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';

$activePage = 'spmb';
$bodyClass  = 'spmb-page';
$pageTitle  = s('spmb.meta_title');
$pageDesc   = s('spmb.meta_description');

$gelombang  = items('spmb_gelombang');
$biaya      = items('spmb_biaya');
$syarat     = items('spmb_syarat');
$formUrl    = safe_url(s('umum.spmb_form_url'));
$brosurFile = s('spmb.brosur_file');
$brosurImg1 = s('spmb.brosur_img1');
$brosurImg2 = s('spmb.brosur_img2');
$beasiswaList = lines(s('spmb.beasiswa_list'));
$progUnggulanList = lines(s('spmb.prog_unggulan_list'));

require INC_DIR . '/header.php';
?>
  <main id="konten">
    <section class="page-hero" data-watermark="<?= e(s('spmb.hero_watermark')) ?>">
      <div class="container page-hero-inner">
        <nav class="breadcrumb reveal" aria-label="Breadcrumb"><a href="index.php">Beranda</a><span aria-hidden="true">/</span><span aria-current="page"><?= e(s('umum.spmb_label')) ?></span></nav>
        <p class="eyebrow reveal"><?= e(s('spmb.hero_eyebrow')) ?></p>
        <h1 class="reveal" data-delay="1"><?= rich(s('spmb.hero_title')) ?></h1>
        <p class="reveal" data-delay="2"><?= e(s('spmb.hero_text')) ?></p>
        <div class="hero-actions reveal" data-delay="3">
          <?php if ($formUrl !== ''): ?>
            <a class="btn btn-lime" id="hero-form-btn" href="<?= e($formUrl) ?>" target="_blank" rel="noreferrer"><?= e(s('spmb.hero_button')) ?> <span class="arrow">↗</span></a>
          <?php endif; ?>
          <?php if ($brosurImg1 !== '' || $brosurFile !== ''): ?>
            <a class="btn btn-ghost" href="#brosur">Lihat &amp; unduh brosur <span class="arrow">↓</span></a>
          <?php endif; ?>
        </div>
      </div>
      <?php if (s('spmb.badge_image') !== ''): ?>
        <img class="spmb-badge-img reveal" src="<?= e(asset(s('spmb.badge_image'))) ?>" alt="Lencana <?= e(s('umum.spmb_label')) ?>" loading="lazy">
      <?php endif; ?>
    </section>

    <nav class="subnav" aria-label="Navigasi halaman SPMB">
      <div class="container subnav-inner">
        <a href="#jadwal" class="active">Jadwal</a>
        <a href="#biaya">Biaya</a>
        <a href="#unggulan">Beasiswa &amp; Unggulan</a>
        <a href="#syarat">Persyaratan</a>
        <?php if ($brosurImg1 !== '' || $brosurImg2 !== '' || $brosurFile !== ''): ?>
          <a href="#brosur">Brosur</a>
        <?php endif; ?>
        <a href="#daftar">Daftar &amp; bertanya</a>
        <a href="#lokasi">Sekretariat</a>
      </div>
    </nav>

    <!-- Jadwal -->
    <section class="section" id="jadwal" aria-labelledby="jadwal-title">
      <div class="container">
        <div class="section-head">
          <div class="reveal">
            <p class="eyebrow"><?= e(s('spmb.jadwal_eyebrow')) ?></p>
            <h2 id="jadwal-title" class="display"><?= rich(s('spmb.jadwal_title')) ?></h2>
          </div>
          <p class="reveal" data-delay="1"><?= e(s('spmb.jadwal_text')) ?></p>
        </div>
        <div class="round-grid">
          <?php foreach ($gelombang as $i => $gl):
            $feat = !empty($gl['featured']);
          ?>
            <article class="round<?= $feat ? ' round--featured' : '' ?> reveal"<?= $i % 3 ? ' data-delay="' . ($i % 3) . '"' : '' ?>>
              <span class="round-index"><?= num2($i + 1) ?></span>
              <span class="icon-badge<?= $feat ? ' icon-badge--lime' : '' ?>"><?= icon('calendar') ?></span>
              <p class="round-label"><?= e($gl['label'] ?? '') ?></p>
              <strong><?= e($gl['tanggal'] ?? '') ?></strong>
              <?php if (!empty($gl['keterangan'])): ?>
                <small><?= e($gl['keterangan']) ?></small>
              <?php endif; ?>
              <?php if (!empty($gl['testing']) || !empty($gl['daftar_ulang'])): ?>
                <dl class="round-meta">
                  <?php if (!empty($gl['testing'])): ?>
                    <div><dt>Testing</dt><dd><?= e($gl['testing']) ?></dd></div>
                  <?php endif; ?>
                  <?php if (!empty($gl['daftar_ulang'])): ?>
                    <div><dt>Daftar Ulang</dt><dd><?= e($gl['daftar_ulang']) ?></dd></div>
                  <?php endif; ?>
                </dl>
              <?php endif; ?>
            </article>
          <?php endforeach; ?>
        </div>

        <?php if (s('spmb.jadwal_jam') !== '' || s('spmb.jadwal_catatan') !== ''): ?>
          <div class="schedule-bar reveal">
            <?php if (s('spmb.jadwal_jam') !== ''): ?>
              <div class="schedule-bar-item">
                <span class="icon-badge icon-badge--lime"><?= icon('calendar') ?></span>
                <div>
                  <small>Hari &amp; Jam Pelayanan</small>
                  <strong><?= e(s('spmb.jadwal_jam')) ?></strong>
                </div>
              </div>
            <?php endif; ?>
            <?php if (s('spmb.jadwal_catatan') !== ''): ?>
              <p class="schedule-bar-note"><?= icon('info') ?><span><?= e(s('spmb.jadwal_catatan')) ?></span></p>
            <?php endif; ?>
          </div>
        <?php endif; ?>
      </div>
    </section>

    <!-- Biaya -->
    <section class="section section--dark on-dark" id="biaya" aria-labelledby="biaya-title">
      <div class="container cost-grid">
        <div class="reveal">
          <p class="eyebrow"><?= e(s('spmb.biaya_eyebrow')) ?></p>
          <h2 id="biaya-title" class="display"><?= rich(s('spmb.biaya_title')) ?></h2>
          <p class="lead"><?= e(s('spmb.biaya_text')) ?></p>
        </div>
        <div class="cost-list reveal" data-delay="1">
          <?php foreach ($biaya as $by): ?>
            <div class="cost-row"><span><?= e($by['item'] ?? '') ?></span><strong><?= e($by['nominal'] ?? '') ?></strong></div>
          <?php endforeach; ?>
          <?php if (s('spmb.biaya_cakupan') !== ''): ?>
            <p><?= rich(s('spmb.biaya_cakupan')) ?></p>
          <?php endif; ?>
          <?php if (s('spmb.biaya_spp') !== ''): ?>
            <p class="spp-note"><?= icon('info') ?><span><?= e(s('spmb.biaya_spp')) ?></span></p>
          <?php endif; ?>
        </div>
      </div>
    </section>

    <!-- Beasiswa & Program Unggulan -->
    <?php if ($beasiswaList || $progUnggulanList): ?>
      <section class="section section--tint" id="unggulan" aria-labelledby="unggulan-title">
        <div class="container">
          <div class="section-head">
            <div class="reveal">
              <p class="eyebrow"><?= e(s('spmb.unggulan_eyebrow')) ?></p>
              <h2 id="unggulan-title" class="display"><?= rich(s('spmb.unggulan_title')) ?></h2>
            </div>
            <p class="reveal" data-delay="1"><?= e(s('spmb.unggulan_text')) ?></p>
          </div>

          <div class="ekskul-category-grid">
            <?php if ($beasiswaList): ?>
              <article class="ekskul-category reveal">
                <div>
                  <div class="ekskul-cat-head">
                    <span class="icon-badge icon-badge--lime"><?= icon('medal') ?></span>
                    <div>
                      <h3><?= e(s('spmb.beasiswa_judul')) ?></h3>
                      <p><?= e(s('spmb.beasiswa_sub')) ?></p>
                    </div>
                  </div>
                  <ul class="skill-list skill-list--single" style="margin-top:20px;margin-bottom:0">
                    <?php foreach ($beasiswaList as $bs): ?>
                      <li><?= icon('check') ?><?= e($bs) ?></li>
                    <?php endforeach; ?>
                  </ul>
                </div>
              </article>
            <?php endif; ?>

            <?php if ($progUnggulanList): ?>
              <article class="ekskul-category reveal" data-delay="1">
                <div>
                  <div class="ekskul-cat-head">
                    <span class="icon-badge icon-badge--lime"><?= icon('star') ?></span>
                    <div>
                      <h3><?= e(s('spmb.prog_unggulan_judul')) ?></h3>
                      <p><?= e(s('spmb.prog_unggulan_sub')) ?></p>
                    </div>
                  </div>
                  <ul class="skill-list skill-list--single" style="margin-top:20px;margin-bottom:0">
                    <?php foreach ($progUnggulanList as $pu): ?>
                      <li><?= icon('check') ?><?= e($pu) ?></li>
                    <?php endforeach; ?>
                  </ul>
                </div>
              </article>
            <?php endif; ?>
          </div>
        </div>
      </section>
    <?php endif; ?>

    <!-- Persyaratan -->
    <section class="section" id="syarat" aria-labelledby="syarat-title">
      <div class="container req-grid">
        <div class="reveal">
          <p class="eyebrow"><?= e(s('spmb.syarat_eyebrow')) ?></p>
          <h2 id="syarat-title" class="display"><?= rich(s('spmb.syarat_title')) ?></h2>
          <p><?= e(s('spmb.syarat_text')) ?></p>
          <?php if ($formUrl !== ''): ?>
            <a class="link-arrow" href="<?= e($formUrl) ?>" target="_blank" rel="noreferrer">Buka formulir online <span>↗</span></a>
          <?php endif; ?>
        </div>
        <ol class="req-list">
          <?php foreach ($syarat as $i => $sy): ?>
            <li class="reveal"><span><?= num2($i + 1) ?></span><p><?= e($sy['teks'] ?? '') ?></p></li>
          <?php endforeach; ?>
        </ol>
      </div>
    </section>

    <!-- Brosur Resmi SPMB -->
    <?php if ($brosurImg1 !== '' || $brosurImg2 !== '' || $brosurFile !== ''): ?>
      <section class="section section--tint" id="brosur" aria-labelledby="brosur-title">
        <div class="container">
          <div class="section-head">
            <div class="reveal">
              <p class="eyebrow"><?= e(s('spmb.brosur_eyebrow')) ?></p>
              <h2 id="brosur-title" class="display"><?= rich(s('spmb.brosur_title')) ?></h2>
            </div>
            <div class="reveal" data-delay="1">
              <p><?= e(s('spmb.brosur_text')) ?></p>
              <?php if ($brosurFile !== ''): ?>
                <div style="margin-top:16px">
                  <a class="btn btn-primary" href="<?= e(asset($brosurFile)) ?>" download="Brosur-SPMB-SMK-ITABA.pdf" target="_blank" rel="noreferrer"><?= e(s('spmb.brosur_btn') ?: 'Unduh Brosur SPMB (PDF)') ?> <span class="arrow">↓</span></a>
                </div>
              <?php endif; ?>
            </div>
          </div>

          <div class="brochure-grid">
            <?php if ($brosurImg1 !== ''):
              $b1Url = asset($brosurImg1);
            ?>
              <figure class="brochure-card reveal">
                <button type="button" class="brochure-media" data-lightbox="brosur" data-src="<?= e($b1Url) ?>" data-caption="Brosur Resmi <?= e(s('umum.spmb_label')) ?> — Halaman 1 (Jadwal, Biaya, Fasilitas, Ekskul &amp; Prestasi)">
                  <img src="<?= e($b1Url) ?>" alt="Brosur <?= e(s('umum.spmb_label')) ?> Halaman 1" loading="lazy" width="1800" height="1273">
                  <span class="award-zoom" aria-hidden="true"><?= icon('zoom') ?></span>
                </button>
                <figcaption>
                  <div>
                    <small>Halaman 1 · Bagian Depan</small>
                    <strong>Jadwal, Biaya, Fasilitas, Ekskul &amp; Prestasi</strong>
                  </div>
                  <a href="<?= e($b1Url) ?>" download="Brosur-SPMB-SMK-ITABA-Hal-1.webp">Unduh gambar ↓</a>
                </figcaption>
              </figure>
            <?php endif; ?>

            <?php if ($brosurImg2 !== ''):
              $b2Url = asset($brosurImg2);
            ?>
              <figure class="brochure-card reveal" data-delay="1">
                <button type="button" class="brochure-media" data-lightbox="brosur" data-src="<?= e($b2Url) ?>" data-caption="Brosur Resmi <?= e(s('umum.spmb_label')) ?> — Halaman 2 (Program Keahlian DKV &amp; TKR, Beasiswa, Program Unggulan &amp; Syarat Pendaftaran)">
                  <img src="<?= e($b2Url) ?>" alt="Brosur <?= e(s('umum.spmb_label')) ?> Halaman 2" loading="lazy" width="1800" height="1273">
                  <span class="award-zoom" aria-hidden="true"><?= icon('zoom') ?></span>
                </button>
                <figcaption>
                  <div>
                    <small>Halaman 2 · Bagian Belakang</small>
                    <strong>Program Keahlian, Beasiswa, Mitra IDUKA &amp; Syarat</strong>
                  </div>
                  <a href="<?= e($b2Url) ?>" download="Brosur-SPMB-SMK-ITABA-Hal-2.webp">Unduh gambar ↓</a>
                </figcaption>
              </figure>
            <?php endif; ?>
          </div>
        </div>
      </section>
    <?php endif; ?>

    <!-- QR -->
    <section class="section section--dark on-dark" id="daftar" aria-labelledby="daftar-title">
      <div class="container">
        <div class="section-head">
          <div class="reveal">
            <p class="eyebrow"><?= e(s('spmb.daftar_eyebrow')) ?></p>
            <h2 id="daftar-title" class="display"><?= rich(s('spmb.daftar_title')) ?></h2>
          </div>
          <p class="reveal" data-delay="1"><?= e(s('spmb.daftar_text')) ?></p>
        </div>
        <div class="qr-grid">
          <article class="qr-card reveal">
            <img src="<?= e(asset(s('spmb.qr_form'))) ?>" alt="QR code formulir pendaftaran <?= e(s('umum.spmb_label')) ?>" loading="lazy">
            <div><span><?= e(s('spmb.qr_form_label')) ?></span><strong><?= e(s('spmb.qr_form_title')) ?></strong><?php if ($formUrl !== ''): ?><a href="<?= e($formUrl) ?>" target="_blank" rel="noreferrer">Atau buka formulir online ↗</a><?php endif; ?></div>
          </article>
          <article class="qr-card reveal" data-delay="1">
            <img src="<?= e(asset(s('spmb.qr_admin'))) ?>" alt="QR code untuk menghubungi admin SPMB" loading="lazy">
            <div><span><?= e(s('spmb.qr_admin_label')) ?></span><strong><?= e(s('spmb.qr_admin_title')) ?></strong><small><?= e(s('spmb.qr_admin_text')) ?></small></div>
          </article>
        </div>
      </div>
    </section>

    <!-- Lokasi & Sekretariat -->
    <section class="section section--tint" id="lokasi" aria-labelledby="lokasi-title">
      <div class="container">
        <div class="location-band reveal">
          <div>
            <p class="eyebrow"><?= e(s('spmb.lokasi_eyebrow')) ?></p>
            <h2 id="lokasi-title" class="display"><?= rich(s('spmb.lokasi_title')) ?></h2>
          </div>
          <div>
            <p><strong>Lokasi Sekretariat:</strong> <?= e(s('umum.address')) ?>.</p>
            <?php if (s('spmb.ketua_panitia') !== ''): ?>
              <p style="font-size:13.5px;color:var(--forest-2);font-weight:600;margin-bottom:12px"><?= e(s('spmb.ketua_panitia')) ?></p>
            <?php endif; ?>
            <a class="link-arrow" href="<?= e(maps_url()) ?>" target="_blank" rel="noreferrer">Lihat petunjuk lokasi di Google Maps <span>↗</span></a>
            <?php if (s('spmb.lokasi_note') !== ''): ?>
              <small><?= e(s('spmb.lokasi_note')) ?></small>
            <?php endif; ?>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Lightbox pratinjau brosur -->
  <dialog class="lightbox" id="lightbox" aria-label="Pratinjau brosur">
    <button type="button" class="lightbox-close" data-lb="close" aria-label="Tutup">✕</button>
    <button type="button" class="lightbox-nav lightbox-prev" data-lb="prev" aria-label="Halaman sebelumnya">‹</button>
    <figure>
      <img id="lightbox-img" src="" alt="">
      <figcaption id="lightbox-cap"></figcaption>
    </figure>
    <button type="button" class="lightbox-nav lightbox-next" data-lb="next" aria-label="Halaman berikutnya">›</button>
  </dialog>
<?php require INC_DIR . '/footer.php'; ?>
