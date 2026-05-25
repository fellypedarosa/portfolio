import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { Camera, Award, X, ChevronLeft, ChevronRight } from 'lucide-react';
import galleryItems from '../data/gallery.json';

interface GalleryItem {
  id: string;
  type: 'photo' | 'cert';
  src: string;
  title: string;
  description: string;
  category: string;
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'photo' | 'cert'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  // Formatador de descrição estilo post de rede social para destacar hashtags
  const formatDescription = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\s+|\n)/);
    return parts.map((part, index) => {
      if (part.startsWith('#') && part.length > 1) {
        return (
          <span
            key={index}
            style={{
              color: 'var(--color-accent)',
              fontWeight: '600',
              transition: 'color var(--animation-default)',
              marginRight: '2px',
              display: 'inline-block'
            }}
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  // Estados e Refs para o Carrossel Deslizante
  const [positionX, setPositionX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const currentTranslate = useRef(0);
  const previousTranslate = useRef(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Modal swipe refs
  const modalTouchStartX = useRef(0);
  const modalTouchStartY = useRef(0);
  const [modalSwipeOffset, setModalSwipeOffset] = useState(0);
  const isModalSwiping = useRef(false);

  const items: GalleryItem[] = galleryItems as GalleryItem[];

  const filteredItems = activeFilter === 'all'
    ? items
    : items.filter(item => item.type === activeFilter);

  // Reinicia a translação quando altera o filtro
  useEffect(() => {
    setPositionX(0);
    currentTranslate.current = 0;
    previousTranslate.current = 0;
  }, [activeFilter]);

  // Estruturação Asimétrica de Masonry Horizontal inspirada no Lando Norris Grid
  const galleryColumns = useMemo(() => {
    interface ColumnData {
      id: string;
      type: 'single-large' | 'double-stack' | 'text-callout';
      items?: GalleryItem[];
      quote?: string;
      subtitle?: string;
      width: string;
    }
    const columns: ColumnData[] = [];
    let i = 0;
    while (i < filteredItems.length) {
      // Inserção de Citações / Callouts tipográficos para quebrar a monotonia e criar visual de luxo
      if (columns.length === 2) {
        columns.push({
          id: 'quote-infra',
          type: 'text-callout',
          quote: 'A estabilidade em cenários de alta criticidade médica é um compromisso de engenharia de rede que salva vidas.',
          subtitle: 'FILOSOFIA DE INFRAESTRUTURA',
          width: '30rem'
        });
      } else if (columns.length === 5) {
        columns.push({
          id: 'quote-devops',
          type: 'text-callout',
          quote: 'Testamos no laboratório doméstico com o rigor do kernel, para orquestrar a produção com a fluidez do negócio.',
          subtitle: 'MINDSET DEVOPS & LAB',
          width: '30rem'
        });
      } else if (columns.length === 8) {
        columns.push({
          id: 'quote-daedalus',
          type: 'text-callout',
          quote: 'O ecossistema Obsidian Daedalus MCP conecta a documentação humana à lógica autônoma dos agentes de IA.',
          subtitle: 'HEURÍSTICA SISTÊMICA',
          width: '30rem'
        });
      }

      // Alternância de colunas: duplas (double-stack) vs simples grandes (single-large)
      if (columns.length === 0) {
        // A primeira coluna (onde ficará a melhor foto) recebe destaque absoluto
        columns.push({
          id: `single-${i}`,
          type: 'single-large',
          items: [filteredItems[i]],
          width: '38rem'
        });
        i += 1;
      } else if (i + 1 < filteredItems.length && columns.length % 2 === 0) {
        columns.push({
          id: `double-${i}`,
          type: 'double-stack',
          items: [filteredItems[i], filteredItems[i + 1]],
          width: '28rem'
        });
        i += 2;
      } else {
        columns.push({
          id: `single-${i}`,
          type: 'single-large',
          items: [filteredItems[i]],
          width: '38rem'
        });
        i += 1;
      }
    }
    return columns;
  }, [filteredItems]);

  // Funções de Arrasto (Mouse & Touch)
  const handleDragStart = (clientX: number) => {
    setIsDragging(true);
    startX.current = clientX;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging) return;
    const deltaX = clientX - startX.current;
    let translate = previousTranslate.current + deltaX;

    // Boundary checks sutil (resistência nas bordas)
    if (trackRef.current && sliderRef.current) {
      const maxScroll = sliderRef.current.clientWidth - trackRef.current.scrollWidth;
      if (translate > 0) translate = deltaX * 0.2; // Resistência no início
      if (translate < maxScroll) translate = maxScroll + (translate - maxScroll) * 0.2; // Resistência no fim
    }

    currentTranslate.current = translate;
    setPositionX(translate);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    
    // Boundary checks finais
    if (trackRef.current && sliderRef.current) {
      const maxScroll = sliderRef.current.clientWidth - trackRef.current.scrollWidth;
      let finalTranslate = currentTranslate.current;

      if (finalTranslate > 0) finalTranslate = 0;
      if (finalTranslate < maxScroll) finalTranslate = maxScroll;

      currentTranslate.current = finalTranslate;
      previousTranslate.current = finalTranslate;
      setPositionX(finalTranslate);
    }
  };

  const slideLeft = () => {
    if (sliderRef.current && trackRef.current) {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const step = 30 * rem; // 30rem step
      let nextTranslate = previousTranslate.current + step;
      if (nextTranslate > 0) nextTranslate = 0;
      
      currentTranslate.current = nextTranslate;
      previousTranslate.current = nextTranslate;
      setPositionX(nextTranslate);
    }
  };

  const slideRight = () => {
    if (sliderRef.current && trackRef.current) {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const step = 30 * rem; // 30rem step
      const maxScroll = sliderRef.current.clientWidth - trackRef.current.scrollWidth;
      let nextTranslate = previousTranslate.current - step;
      if (nextTranslate < maxScroll) nextTranslate = maxScroll;

      currentTranslate.current = nextTranslate;
      previousTranslate.current = nextTranslate;
      setPositionX(nextTranslate);
    }
  };

  // Funções para navegar pelos itens no Lightbox (Ciclagem Infinita)
  const handlePrevItem = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : filteredItems.length - 1;
    setSelectedItem(filteredItems[prevIndex]);
  };

  const handleNextItem = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(item => item.id === selectedItem.id);
    const nextIndex = currentIndex < filteredItems.length - 1 ? currentIndex + 1 : 0;
    setSelectedItem(filteredItems[nextIndex]);
  };

  // Suporte a Navegação de Teclado (ArrowLeft, ArrowRight, Escape)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === 'ArrowLeft') {
        handlePrevItem();
      } else if (e.key === 'ArrowRight') {
        handleNextItem();
      } else if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, filteredItems]);

  // Adiciona a classe 'lightbox-open' no body ao abrir o modal para ocultar a premium header
  useEffect(() => {
    if (selectedItem) {
      document.body.classList.add('lightbox-open');
    } else {
      document.body.classList.remove('lightbox-open');
    }
    return () => {
      document.body.classList.remove('lightbox-open');
    };
  }, [selectedItem]);

  // Modal touch swipe handlers
  const handleModalTouchStart = useCallback((e: React.TouchEvent) => {
    modalTouchStartX.current = e.touches[0].clientX;
    modalTouchStartY.current = e.touches[0].clientY;
    isModalSwiping.current = false;
    setModalSwipeOffset(0);
  }, []);

  const handleModalTouchMove = useCallback((e: React.TouchEvent) => {
    const diffX = e.touches[0].clientX - modalTouchStartX.current;
    const diffY = e.touches[0].clientY - modalTouchStartY.current;
    // Only swipe horizontally if horizontal movement > vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10) {
      isModalSwiping.current = true;
      setModalSwipeOffset(diffX * 0.4); // dampened visual feedback
    }
  }, []);

  const handleModalTouchEnd = useCallback(() => {
    const threshold = 60;
    if (isModalSwiping.current) {
      if (modalSwipeOffset < -threshold) {
        handleNextItem();
      } else if (modalSwipeOffset > threshold) {
        handlePrevItem();
      }
    }
    setModalSwipeOffset(0);
    isModalSwiping.current = false;
  }, [modalSwipeOffset, selectedItem, filteredItems]);

  return (
    <div className="section-padding" id="galeria" style={{ borderTop: '1px solid var(--color-border)', transition: 'border-color var(--animation-default)' }}>
      <div className="container">
        {/* Título editorial da galeria */}
        <div style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <span className="eyebrow-text">Portfólio Visual & Documental</span>
            <h2 className="headline-section" style={{ margin: '0' }}>Momentos Técnicos <em>&</em> Certificados</h2>
          </div>
          <p style={{ maxWidth: '480px', color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            Deslize horizontalmente para visualizar fotos reais de infraestruturas instaladas por mim, racks de servidores corporativos, montagens de laboratórios e certificados de especialização.
          </p>
        </div>

        {/* Filtros da Galeria */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '2.5rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem', transition: 'border-color var(--animation-default)', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveFilter('all')}
            className={`mode-toggle-btn ${activeFilter === 'all' ? 'active' : ''}`}
          >
            Tudo
          </button>
          <button
            onClick={() => setActiveFilter('photo')}
            className={`mode-toggle-btn ${activeFilter === 'photo' ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Camera size={12} /> Fotos Técnicas
          </button>
          <button
            onClick={() => setActiveFilter('cert')}
            className={`mode-toggle-btn ${activeFilter === 'cert' ? 'active' : ''}`}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Award size={12} /> Certificados
          </button>
        </div>

        {/* Carrossel Deslizante Slider */}
        <div
          ref={sliderRef}
          className="slider-w"
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={(e) => window.innerWidth > 767 && handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => window.innerWidth > 767 && handleDragMove(e.touches[0].clientX)}
          onTouchEnd={() => window.innerWidth > 767 && handleDragEnd()}
        >
          <div
            ref={trackRef}
            className="slider-track"
            style={{
              transform: `translateX(${positionX}px)`,
              transition: isDragging ? 'none' : 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'flex',
              gap: '2rem',
              alignItems: 'center'
            }}
          >
            {galleryColumns.map(col => {
              if (col.type === 'single-large') {
                const item = col.items![0];
                return (
                  <div
                    key={col.id}
                    className="slider-item-card"
                    style={{
                      width: col.width,
                      height: '520px',
                      display: 'flex',
                      flexDirection: 'column',
                      cursor: 'pointer',
                      flexShrink: 0
                    }}
                    onClick={() => {
                      if (!isDragging) setSelectedItem(item);
                    }}
                  >
                    <div style={{ position: 'relative', overflow: 'hidden', height: '360px' }}>
                      <img
                        src={item.src}
                        alt={item.title}
                        draggable="false"
                        loading="lazy"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '160px', background: 'var(--color-card-bg)', borderTop: '1px solid var(--color-border)', transition: 'background-color var(--animation-default), border-color var(--animation-default)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span className="badge">
                          {item.category}
                        </span>
                        <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                          {item.type === 'photo' ? 'FOTO PRÁTICA' : 'CERTIFICADO'}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '0.95rem', fontFamily: 'var(--font-hero-header)', color: 'var(--color-text-primary)', marginBottom: '0.4rem', transition: 'color var(--animation-default)' }}>
                        {item.title}
                      </h3>
                      <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: '1.5' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              } else if (col.type === 'double-stack') {
                return (
                  <div
                    key={col.id}
                    className="slider-double-column"
                    style={{
                      width: col.width,
                      height: '520px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.25rem',
                      flexShrink: 0
                    }}
                  >
                    {col.items!.map(item => (
                      <div
                        key={item.id}
                        className="slider-item-card"
                        style={{
                          height: '250px',
                          width: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          cursor: 'pointer'
                        }}
                        onClick={() => {
                          if (!isDragging) setSelectedItem(item);
                        }}
                      >
                        <div style={{ position: 'relative', overflow: 'hidden', height: '155px' }}>
                          <img
                            src={item.src}
                            alt={item.title}
                            draggable="false"
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>
                        <div style={{ padding: '0.8rem 1.2rem', display: 'flex', flexDirection: 'column', height: '95px', background: 'var(--color-card-bg)', borderTop: '1px solid var(--color-border)', transition: 'background-color var(--animation-default), border-color var(--animation-default)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                            <span className="badge" style={{ padding: '1px 6px', fontSize: '0.6rem' }}>
                              {item.category}
                            </span>
                            <span style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                              {item.type === 'photo' ? 'FOTO' : 'CERT'}
                            </span>
                          </div>
                          <h3 style={{ fontSize: '0.8rem', fontFamily: 'var(--font-hero-header)', color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', transition: 'color var(--animation-default)' }}>
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              } else if (col.type === 'text-callout') {
                return (
                  <div
                    key={col.id}
                    className="premium-card slider-text-column"
                    style={{
                      width: col.width,
                      height: '520px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      padding: '3.5rem',
                      background: 'var(--color-accent-bg)',
                      border: '1px solid var(--color-border)',
                      borderRadius: '6px',
                      boxSizing: 'border-box',
                      flexShrink: 0
                    }}
                  >
                    <span className="eyebrow-text" style={{ fontSize: '0.65rem', marginBottom: '1.5rem', color: 'var(--color-accent)' }}>
                      {col.subtitle}
                    </span>
                    <blockquote style={{
                      fontFamily: 'var(--font-italic-accent)',
                      fontSize: '1.5rem',
                      fontStyle: 'italic',
                      lineHeight: '1.5',
                      color: 'var(--color-text-primary)',
                      marginBottom: '2rem'
                    }}>
                      "{col.quote}"
                    </blockquote>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--color-text-muted)' }}>
                        // DIRETRIZ REAL
                      </span>
                      <span style={{
                        fontFamily: "'Playfair Display', serif",
                        fontStyle: 'italic',
                        fontSize: '1rem',
                        color: 'var(--color-accent)',
                        fontWeight: 'bold',
                        marginLeft: 'auto'
                      }}>
                        Fellype Rosa
                      </span>
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>

        {/* Controles de Slider */}
        <div className="slider-controls">
          <button onClick={slideLeft} className="slider-control-btn" aria-label="Slide anterior">
            <ChevronLeft size={18} />
          </button>
          <button onClick={slideRight} className="slider-control-btn" aria-label="Próximo slide">
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Modal Lightbox Premium */}
        {selectedItem && (
          <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
            {/* Botão de Navegação: Anterior */}
            <button className="modal-nav-btn prev" onClick={handlePrevItem} aria-label="Item anterior">
              <ChevronLeft size={24} />
            </button>

            <div
              className="modal-container-wrapper"
              onClick={e => e.stopPropagation()}
              onTouchStart={handleModalTouchStart}
              onTouchMove={handleModalTouchMove}
              onTouchEnd={handleModalTouchEnd}
            >
              <div className="modal-content">
                <div className="modal-img-container">
                  <img
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    className="modal-img modal-img-swipe"
                    style={{ transform: `translateX(${modalSwipeOffset}px)`, opacity: modalSwipeOffset !== 0 ? 0.85 : 1 }}
                    draggable="false"
                  />
                </div>
                <div className="modal-info">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                    <span className="badge" style={{ borderColor: 'var(--color-border)', color: 'var(--color-accent)', background: 'var(--color-accent-bg)', padding: '4px 10px', fontSize: '0.65rem' }}>
                      {selectedItem.category}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-hero-header)', fontSize: '1.3rem', color: 'var(--color-text-primary)', marginBottom: '8px', transition: 'color var(--animation-default)' }}>
                    {selectedItem.title}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: '1.7', margin: '0', whiteSpace: 'pre-wrap' }}>
                    {formatDescription(selectedItem.description)}
                  </p>
                </div>
              </div>
            </div>

            {/* Botão de Navegação: Próximo */}
            <button className="modal-nav-btn next" onClick={handleNextItem} aria-label="Próximo item">
              <ChevronRight size={24} />
            </button>

            {/* Botão de Fechar */}
            <button className="modal-close" onClick={() => setSelectedItem(null)} aria-label="Fechar visualização">
              <X size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
