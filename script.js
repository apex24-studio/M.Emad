/* ==========================================================================
   APPLE FLAGSHIP SHOWCASE INTERACTIVITY — MOHAMED EMAD
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------- 1. SCROLL PROGRESS & NAV SPY --------------------
    const scrollProgress = document.getElementById('scroll-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const studioFrame = document.getElementById('studio-display-frame');

    function handleScroll() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
            const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
            scrollProgress.style.width = `${pct}%`;
        }

        // Scroll-spy active nav link
        let currentId = 'hero';
        sections.forEach((sec) => {
            const top = sec.offsetTop - 130;
            if (scrollTop >= top) {
                currentId = sec.id;
            }
        });
        navLinks.forEach((link) => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${currentId}`);
        });

        // Subtle Apple Keynote scale/depth on hero Pro Display stage
        if (studioFrame && window.innerWidth > 768) {
            const clamped = Math.min(scrollTop, 360);
            const scale = 1 - (clamped / 360) * 0.025;
            studioFrame.style.transform = `scale(${scale.toFixed(4)})`;
        } else if (studioFrame) {
            studioFrame.style.transform = '';
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // -------------------- 2. MOBILE NAVIGATION DRAWER --------------------
    const menuBtn = document.getElementById('nav-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleDrawer(forceOpen) {
        if (!menuBtn || !mobileDrawer) return;
        const shouldOpen = typeof forceOpen === 'boolean'
            ? forceOpen
            : !mobileDrawer.classList.contains('open');

        mobileDrawer.classList.toggle('open', shouldOpen);
        menuBtn.classList.toggle('open', shouldOpen);
        menuBtn.setAttribute('aria-expanded', String(shouldOpen));
    }

    if (menuBtn) {
        menuBtn.addEventListener('click', () => toggleDrawer());
    }

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => toggleDrawer(false));
    });

    // -------------------- 3. SCROLL REVEAL OBSERVER --------------------
    const revealEls = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // -------------------- 4. APPLE FEATURE CAROUSEL & DETAIL SHEET --------------------
    const carousel = document.getElementById('feature-carousel');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (carousel) {
        const step = 350;
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                // In RTL, scrolling right (towards start) uses positive left value
                carousel.scrollBy({ left: step, behavior: 'smooth' });
            });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                // In RTL, scrolling left (towards next cards) uses negative left value
                carousel.scrollBy({ left: -step, behavior: 'smooth' });
            });
        }
    }

    const storyData = {
        hook: {
            kicker: '01 · RETENTION ARCHITECTURE',
            title: 'هندسة الثواني الثلاث الأولى',
            desc: 'خوارزميات TikTok و Reels تحكم على الفيديو من أول 3 ثوانٍ. نصمم بداية خاطفة تجمع بين الحركة البصرية والكابشن التفاعلي.',
            points: [
                'قص اللقطات الميتة وبدء الفيديو من ذروة الحركة مباشرة',
                'عناوين ديناميكية متزامنة مع الصوت لجذب القراءة',
                'انتقالات بصرية مدروسة تمنع المشاهد من التمرير'
            ]
        },
        color: {
            kicker: '02 · CINEMA COLOR GRADING',
            title: 'تصحيح الألوان وبناء الهوية البصرية',
            desc: 'تحويل اللقطات المصورة بالهاتف أو الكاميرا إلى مظهر سينمائي متوازن يعكس فخامة علامتك التجارية.',
            points: [
                'موازنة الإضاءة والظلال وحماية درجات البشرة الطبيعية',
                'تطبيق LUTs مخصصة تناسب طبيعة المطاعم أو العيادات',
                'ضبط التباين ليظهر الفيديو بوضوح على شاشات الموبايل'
            ]
        },
        pacing: {
            kicker: '03 · DYNAMIC SPEED RAMPS',
            title: 'إيقاع مونتاج سريع ومتوازن',
            desc: 'ربط المشاهد بسلاسة عبر منحنيات السرعة (Speed Ramps) والانتقالات الحركية المتناغمة مع إيقاع الموسيقى.',
            points: [
                'تسريع وتبطيء محسوب لإبراز اللحظات الجوهرية في المنتج',
                'تقطيع إيقاعي متطابق مع نبضات الصوت (Beat Sync)',
                'إضافة B-Roll داعم يثري القصة دون تشتيت'
            ]
        },
        sound: {
            kicker: '04 · SPATIAL AUDIO MASTERING',
            title: 'هندسة صوتية ومؤثرات احترافية',
            desc: 'الصوت يمثل نصف تجربة المشاهدة. ننظف الضوضاء ونضيف مؤثرات SFX دقيقة تمنح كل حركة ثقلاً وواقعية.',
            points: [
                'عزل الضوضاء وتوضيح صوت المتحدث بتقنيات EQ و Compression',
                'دمج مؤثرات Whoosh و Risers و Foley المناسبة للمشهد',
                'معايرة الصوت عند -14 LUFS لمنع تشوهه على المنصات'
            ]
        },
        delivery: {
            kicker: '05 · PLATFORM READY EXPORT',
            title: 'تصدير مثالي وجاهزية كاملة للنشر',
            desc: 'نستخرج النسخة النهائية بأعلى وضوح متوافق مع ضغط السوشيال ميديا حتى لا تفقد الجودة عند الرفع.',
            points: [
                'تصدير رأسي 9:16 بدقة 4K / 1080p60 للريلز وتيك توك',
                'نسخ أفقية 16:9 لإعلانات يوتيوب والشاشات الكبيرة',
                'تسليم سريع خلال 24 ساعة للمشاريع العاجلة'
            ]
        }
    };

    const storyModal = document.getElementById('story-modal');
    const storyModalClose = document.getElementById('story-modal-close');
    const storyModalKicker = document.getElementById('story-modal-kicker');
    const storyModalTitle = document.getElementById('story-modal-title');
    const storyModalDesc = document.getElementById('story-modal-desc');
    const storyModalList = document.getElementById('story-modal-list');

    function openStoryModal(key) {
        const info = storyData[key];
        if (!info || !storyModal) return;
        storyModalKicker.textContent = info.kicker;
        storyModalTitle.textContent = info.title;
        storyModalDesc.textContent = info.desc;
        storyModalList.innerHTML = '';
        info.points.forEach((pt) => {
            const li = document.createElement('li');
            const icon = document.createElement('i');
            icon.className = 'fa-solid fa-check';
            const span = document.createElement('span');
            span.textContent = pt;
            li.appendChild(icon);
            li.appendChild(span);
            storyModalList.appendChild(li);
        });
        storyModal.classList.add('active');
        storyModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeStoryModal() {
        if (!storyModal) return;
        storyModal.classList.remove('active');
        storyModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.feature-story-card').forEach((card) => {
        card.addEventListener('click', () => {
            openStoryModal(card.getAttribute('data-story'));
        });
    });

    if (storyModalClose) storyModalClose.addEventListener('click', closeStoryModal);
    if (storyModal) {
        storyModal.addEventListener('click', (e) => {
            if (e.target === storyModal) closeStoryModal();
        });
    }

    // -------------------- 5. INTERACTIVE COLOR GRADING LAB --------------------
    const gradingMonitor = document.getElementById('grading-monitor');
    const gradeBefore = document.getElementById('grade-before-layer');
    const gradeAfter = document.getElementById('grade-after-layer');
    const gradeDivider = document.getElementById('grade-divider');
    const afterLutLabel = document.getElementById('after-lut-label');
    const lutPills = document.querySelectorAll('.lut-pill');

    let currentSplit = 52;
    let isDraggingSlider = false;

    function setSliderSplit(pct) {
        const clamped = Math.min(95, Math.max(5, pct));
        currentSplit = clamped;
        if (gradeBefore) {
            gradeBefore.style.clipPath = `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`;
        }
        if (gradeDivider) {
            gradeDivider.style.left = `${clamped.toFixed(2)}%`;
            gradeDivider.setAttribute('aria-valuenow', String(Math.round(clamped)));
        }
    }

    function updateSplitFromClientX(clientX) {
        if (!gradingMonitor) return;
        const rect = gradingMonitor.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSliderSplit(pct);
    }

    if (gradingMonitor && gradeDivider) {
        setSliderSplit(currentSplit);

        gradingMonitor.addEventListener('pointerdown', (e) => {
            isDraggingSlider = true;
            updateSplitFromClientX(e.clientX);
        });

        window.addEventListener('pointermove', (e) => {
            if (!isDraggingSlider) return;
            updateSplitFromClientX(e.clientX);
        });

        window.addEventListener('pointerup', () => {
            isDraggingSlider = false;
        });

        gradeDivider.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') setSliderSplit(currentSplit - 4);
            if (e.key === 'ArrowRight') setSliderSplit(currentSplit + 4);
        });
    }

    const lutLabels = {
        warm: 'PRO GRADE · WARM CINEMA',
        teal: 'PRO GRADE · MOODY TEAL',
        commercial: 'PRO GRADE · CRISP COMMERCIAL',
        noir: 'PRO GRADE · FILM NOIR'
    };

    lutPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            lutPills.forEach((p) => p.classList.remove('active'));
            pill.classList.add('active');
            const lut = pill.getAttribute('data-lut');
            if (gradeAfter) gradeAfter.setAttribute('data-lut', lut);
            if (afterLutLabel) afterLutLabel.textContent = lutLabels[lut] || 'PRO GRADE';
        });
    });

    // -------------------- 6. INTERACTIVE SPECIALTIES SWITCHER --------------------
    const craftData = {
        restaurants: {
            badge: 'RESTAURANTS & CAFES',
            title: 'إبراز الشهية والتفاصيل بأسلوب سينمائي',
            desc: 'لقطات مقربة سريعة الإيقاع (Speed Ramps)، مؤثرات صوتية حقيقية للطهي والصب، وتصحيح ألوان دافئ يجعل المشاهد يشعر بمذاق المنتج قبل زيارتك.',
            features: [
                'مؤثرات صوتية (ASMR & Foley) تعزز الإحساس بالمنتج',
                'انتقالات إيقاعية متوافقة مع ترندات Reels و TikTok',
                'تصحيح ألوان يبرز نضارة المكونات وفخامة المكان'
            ],
            image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200',
            filter: 'restaurants'
        },
        clinics: {
            badge: 'MEDICAL & CLINICS',
            title: 'بناء الثقة والاحترافية من أول مشاهدة',
            desc: 'إخراج نظيف ومشرق ينقل جودة الرعاية الطبية والتقنيات الحديثة داخل العيادة، مع مونتاج رصين وكابشنز واضحة ترفع معدل الحجز والاستشارات.',
            features: [
                'تصحيح ألوان طبيعي ونقي يعكس النظافة والاعتمادية',
                'عناوين توضيحية وتنسيق حديث للنتائج الطبية (Before / After)',
                'هندسة صوتية واضحة للطبيب مع موسيقى خلفية هادئة'
            ],
            image: 'https://images.unsplash.com/photo-1638202993928-7267aad84c31?auto=format&fit=crop&q=80&w=1200',
            filter: 'clinics'
        },
        'capcut-ai': {
            badge: 'CREATORS & CAPCUT PRO',
            title: 'إيقاع فيروسي مصمم خصيصاً لصنّاع المحتوى',
            desc: 'توليف سريع يجمع بين قوة CapCut Pro وتقنيات المونتاج السينمائي، لرفع نسبة إكمال الفيديو (Completion Rate) وتحقيق أعلى انتشار عضوي.',
            features: [
                'هوك بصري وصوتي في أول 3 ثوانٍ يمنع التمرير',
                'كابشنز متحركة متزامنة مع نبرة الصوت واللقطات',
                'تسليم فوري متوافق مع أبعاد Reels و Shorts و TikTok'
            ],
            image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
            filter: 'capcut-ai'
        }
    };

    const craftTabs = document.querySelectorAll('.craft-tab');
    const craftBadge = document.getElementById('craft-badge');
    const craftTitle = document.getElementById('craft-title');
    const craftDesc = document.getElementById('craft-desc');
    const craftFeatures = document.getElementById('craft-features');
    const craftImage = document.getElementById('craft-image');
    const craftJumpBtn = document.getElementById('craft-jump-btn');

    craftTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const key = tab.getAttribute('data-craft');
            const item = craftData[key];
            if (!item) return;

            craftTabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            if (craftBadge) craftBadge.textContent = item.badge;
            if (craftTitle) craftTitle.textContent = item.title;
            if (craftDesc) craftDesc.textContent = item.desc;
            if (craftImage) craftImage.src = item.image;
            if (craftJumpBtn) craftJumpBtn.setAttribute('data-jump-filter', item.filter);

            if (craftFeatures) {
                craftFeatures.innerHTML = '';
                item.features.forEach((feat) => {
                    const li = document.createElement('li');
                    const icon = document.createElement('i');
                    icon.className = 'fa-solid fa-check';
                    const text = document.createTextNode(` ${feat}`);
                    li.appendChild(icon);
                    li.appendChild(text);
                    craftFeatures.appendChild(li);
                });
            }
        });
    });

    if (craftJumpBtn) {
        craftJumpBtn.addEventListener('click', () => {
            const targetFilter = craftJumpBtn.getAttribute('data-jump-filter') || 'all';
            applyWorkFilter(targetFilter);
        });
    }

    // -------------------- 7. PORTFOLIO FILTER, LIGHTBOX & FIREBASE --------------------
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const videoFrame = document.getElementById('video-frame');
    const closeLightboxBtn = document.querySelector('.close-lightbox');

    function openVideoLightbox(youtubeId) {
        if (!lightbox || !videoFrame) return;
        const safeId = encodeURIComponent(youtubeId);
        videoFrame.innerHTML = `<iframe src="https://www.youtube.com/embed/${safeId}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
        lightbox.style.display = 'flex';
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoLightbox() {
        if (!lightbox || !videoFrame) return;
        lightbox.style.display = 'none';
        lightbox.setAttribute('aria-hidden', 'true');
        videoFrame.innerHTML = '';
        document.body.style.overflow = '';
    }

    if (closeLightboxBtn) {
        closeLightboxBtn.addEventListener('click', closeVideoLightbox);
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeVideoLightbox();
        });
    }

    function applyWorkFilter(filterValue) {
        filterBtns.forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-filter') === filterValue);
        });

        const cards = document.querySelectorAll('#dynamic-work-grid .work-card');
        cards.forEach((card) => {
            const cat = card.getAttribute('data-category');
            const matches = filterValue === 'all' || cat === filterValue;
            card.classList.toggle('hide', !matches);
        });
    }

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            applyWorkFilter(btn.getAttribute('data-filter'));
        });
    });

    // Bind fallback cards to lightbox preview
    document.querySelectorAll('#dynamic-work-grid .work-card').forEach((card) => {
        card.addEventListener('click', () => {
            openVideoLightbox('dQw4w9WgXcQ');
        });
    });

    // Fetch dynamic portfolio videos from Firebase Firestore
    async function fetchPortfolioVideos() {
        const grid = document.getElementById('dynamic-work-grid');
        if (!grid || typeof db === 'undefined') return;

        try {
            const querySnapshot = await db.collection('videos').get();
            if (querySnapshot.empty) return;

            grid.innerHTML = '';

            const categoriesMap = {
                'capcut-ai': 'CapCut Pro · Reels',
                restaurants: 'مطاعم · Commercial',
                clinics: 'عيادات طبية · Medical',
                cafes: 'كافيهات · Lifestyle',
                other: 'أعمال مختارة · Studio'
            };

            const fallbackThumb = 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200';
            let isFirst = true;

            querySnapshot.forEach((docSnap) => {
                const data = docSnap.data() || {};
                const title = data.title || 'مشروع جديد';
                const category = data.category || 'other';
                const url = data.url || '';
                const platform = data.platform || 'other';
                const thumbnailUrl = data.thumbnailUrl || fallbackThumb;

                const card = document.createElement('div');
                card.className = `work-card ${isFirst ? 'featured' : ''}`;
                card.setAttribute('data-category', category);

                const mediaDiv = document.createElement('div');
                mediaDiv.className = 'card-media';

                const img = document.createElement('img');
                img.src = thumbnailUrl;
                img.alt = title;
                img.className = 'project-img';
                img.loading = 'lazy';
                img.onerror = () => {
                    img.src = fallbackThumb;
                };

                const scrim = document.createElement('div');
                scrim.className = 'card-scrim';

                const playBtn = document.createElement('div');
                playBtn.className = 'play-glass-btn';
                playBtn.setAttribute('aria-label', 'تشغيل الفيديو');
                playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';

                mediaDiv.appendChild(img);
                mediaDiv.appendChild(scrim);
                mediaDiv.appendChild(playBtn);

                const infoDiv = document.createElement('div');
                infoDiv.className = 'card-info';

                const catSpan = document.createElement('span');
                catSpan.className = 'category-tag';
                catSpan.textContent = categoriesMap[category] || category;

                const titleEl = document.createElement('h3');
                titleEl.className = 'project-title';
                titleEl.textContent = title;

                infoDiv.appendChild(catSpan);
                infoDiv.appendChild(titleEl);

                card.appendChild(mediaDiv);
                card.appendChild(infoDiv);

                card.addEventListener('click', () => {
                    if (platform === 'youtube' && data.videoId) {
                        openVideoLightbox(data.videoId);
                    } else if (url && /^https?:\/\//i.test(url)) {
                        window.open(url, '_blank', 'noopener,noreferrer');
                    }
                });

                grid.appendChild(card);
                isFirst = false;
            });

            // Re-apply active filter if user already picked one
            const activeBtn = document.querySelector('.filter-btn.active');
            if (activeBtn) {
                applyWorkFilter(activeBtn.getAttribute('data-filter'));
            }
        } catch (err) {
            console.log('استخدام الأعمال الافتراضية لعدم توفر اتصال بقاعدة البيانات حالياً.');
        }
    }

    fetchPortfolioVideos();

    // -------------------- 8. SOCIAL CONTACT MODAL --------------------
    const startNowBtn = document.getElementById('start-now-btn');
    const heroStartBtn = document.getElementById('hero-start-btn');
    const socialModal = document.getElementById('social-modal');
    const socialModalClose = document.getElementById('social-modal-close');

    function openSocialModal() {
        if (!socialModal) return;
        socialModal.classList.add('active');
        socialModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSocialModal() {
        if (!socialModal) return;
        socialModal.classList.remove('active');
        socialModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    [startNowBtn, heroStartBtn].forEach((btn) => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openSocialModal();
            });
        }
    });

    if (socialModalClose) {
        socialModalClose.addEventListener('click', closeSocialModal);
    }

    if (socialModal) {
        socialModal.addEventListener('click', (e) => {
            if (e.target === socialModal) closeSocialModal();
        });
    }

    // Close modals & drawer on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSocialModal();
            closeStoryModal();
            closeVideoLightbox();
            toggleDrawer(false);
        }
    });
});
