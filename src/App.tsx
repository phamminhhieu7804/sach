import { useEffect, useState } from 'react';
import { MobileTabBar } from './components/MobileTabBar';
import { NoteModal } from './components/NoteModal';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { BOOK_MAP } from './data/libraryCatalog';
import { AI_PROMPTS } from './data/toolsData';
import { EconToolsView } from './features/econ/EconToolsView';
import { GlossaryView } from './features/glossary/GlossaryView';
import { BookshelfView } from './features/library/BookshelfView';
import { BookSwitchSheet } from './features/library/BookSwitchSheet';
import { MbaToolsView } from './features/mba/MbaToolsView';
import { MktToolsView } from './features/mkt/MktToolsView';
import { MoneyToolsView } from './features/money/MoneyToolsView';
import { NotesDrawer } from './features/notes/NotesDrawer';
import { PracticeHub } from './features/practice/PracticeHub';
import { PromptsView } from './features/prompts/PromptsView';
import { LessonReader } from './features/reader/LessonReader';
import { useAppState } from './hooks/useAppState';
import { useLibraryState } from './hooks/useLibraryState';
import { LucianToastStack } from './lucian/LucianToastStack';
import type { HighlightColor, HighlightEntry, ViewRoute } from './types/curriculum';
import type { BookId, BookMeta } from './types/library';
import { getBookLessons, resolveHighlightBookId } from './utils/libraryHelpers';

type ModalState =
  | { kind: 'draft'; bookId: BookId; lessonId: string; blockId: string; quote: string }
  | { kind: 'edit'; entry: HighlightEntry };

export function App() {
  const s = useAppState();
  const lib = useLibraryState();
  const [route, setRoute] = useState<ViewRoute>({ kind: 'overview' });
  const [highlightMode, setHighlightMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [noteModal, setNoteModal] = useState<ModalState | null>(null);

  const navigate = (next: ViewRoute) => {
    setRoute(next);
    if (next.kind === 'lesson') lib.recordLessonVisit(next.bookId as BookId, next.lessonId);
    else if (next.kind === 'econ-tools') lib.setActiveBookId('econ');
    else if (next.kind === 'mba-tools') lib.setActiveBookId('mba');
    else if (next.kind === 'money-tools') lib.setActiveBookId('money');
    else if (next.kind === 'mkt-tools') lib.setActiveBookId('mkt');
    else if (next.kind === 'practice' || next.kind === 'prompts') lib.setActiveBookId('tuduy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSelectBook = (book: BookMeta) => {
    navigate({ kind: 'lesson', bookId: book.id, lessonId: lib.lastByBook[book.id] || book.firstLessonId! });
  };

  const jumpToHighlight = (entry: HighlightEntry) => {
    navigate({ kind: 'lesson', bookId: resolveHighlightBookId(entry), lessonId: entry.lessonId });
    window.setTimeout(() => {
      const target = document.querySelector(`[data-hl-id="${entry.id}"]`) ?? document.querySelector(`[data-block-id="${entry.blockId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.classList.add('hl-pulse');
        window.setTimeout(() => target.classList.remove('hl-pulse'), 1400);
      }
    }, 220);
  };

  const activeBookId: BookId = route.kind === 'lesson' ? (route.bookId as BookId) : lib.activeBookId;
  const activeBookLessons = getBookLessons(activeBookId, lib.books);
  const activeLesson = route.kind === 'lesson' ? activeBookLessons.find((l) => l.id === route.lessonId) ?? null : null;

  const getBreadcrumb = (): string => {
    if (route.kind === 'overview') return 'Kệ sách · 5 cuốn';
    if (route.kind === 'lesson' && activeLesson) return `${BOOK_MAP[activeBookId]?.shortTitle ?? ''} · ${activeLesson.code}`;
    if (route.kind === 'econ-tools') return 'Kinh tế học · Quy luật & Tình huống';
    if (route.kind === 'mba-tools') return 'MBA · Máy tính & Công thức';
    if (route.kind === 'money-tools') return 'Tâm lý tiền · Chia lương & Test';
    if (route.kind === 'mkt-tools') return 'Marketing · Case 25k & Tờ dán bàn';
    if (route.kind === 'practice') return 'Tư duy · Lộ trình & Công cụ';
    if (route.kind === 'prompts') return `Tư duy · ${AI_PROMPTS.length} câu lệnh AI`;
    if (route.kind === 'glossary') return 'Từ điển hợp nhất';
    return 'Sổ tay đánh dấu';
  };

  return (
    <div className="flex min-h-dvh w-full max-w-full overflow-x-clip">
      <Sidebar
        route={route}
        activeBookId={lib.activeBookId}
        books={lib.books}
        doneLessons={s.doneLessons}
        highlightCount={s.highlights.length}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenu}
        onNavigate={navigate}
        onOpenBookSwitcher={() => setSwitcherOpen(true)}
        onCloseMobile={() => setMobileMenu(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          breadcrumb={getBreadcrumb()}
          showReaderControls={route.kind === 'lesson'}
          readMode={lib.readMode}
          onSetReadMode={lib.setReadMode}
          fontScale={lib.fontScale}
          onCycleFontScale={lib.cycleFontScale}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebarCollapse={() => setSidebarCollapsed((v) => !v)}
          highlightMode={highlightMode}
          onToggleHighlightMode={() => {
            setHighlightMode((v) => !v);
            s.pushToast(highlightMode ? 'Đã tắt đánh dấu' : 'Đã bật đánh dấu');
          }}
          highlightCount={s.highlights.length}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenNotes={() => navigate({ kind: 'notes' })}
          onOpenMenu={() => setMobileMenu(true)}
          dark={s.dark}
          onToggleDark={s.setDark}
        />

        <main className="min-w-0 flex-1">
          {route.kind === 'overview' && (
            <BookshelfView
              activeBookId={lib.activeBookId}
              lastByBook={lib.lastByBook}
              doneLessons={s.doneLessons}
              highlightCount={s.highlights.length}
              books={lib.books}
              onNavigate={navigate}
            />
          )}

          {route.kind === 'lesson' && !activeLesson && (
            <div className="px-6 py-16 text-center text-[14px] text-[var(--apple-secondary)]">
              {lib.loadError ? `Lỗi tải sách: ${lib.loadError}` : 'Đang mở sách...'}
            </div>
          )}

          {activeLesson && (
            <LessonReader
              bookId={activeBookId}
              bookTitle={BOOK_MAP[activeBookId]?.shortTitle ?? ''}
              bookLessons={activeBookLessons}
              lesson={activeLesson}
              isDone={s.doneLessons.includes(activeLesson.id)}
              readMode={lib.readMode}
              fontScale={lib.fontScale}
              highlightMode={highlightMode}
              highlights={s.highlights}
              onSetReadMode={lib.setReadMode}
              onToggleDone={() => s.toggleLessonDone(activeLesson.id)}
              onAddHighlight={(quote, blockId, color, note) => s.addHighlight({ bookId: activeBookId, lessonId: activeLesson.id, blockId, quote, color, note })}
              onOpenNoteDraft={(quote, blockId) => setNoteModal({ kind: 'draft', bookId: activeBookId, lessonId: activeLesson.id, blockId, quote })}
              onEditHighlight={(entry) => setNoteModal({ kind: 'edit', entry })}
              onNavigate={navigate}
              onToast={(msg) => s.pushToast(msg)}
            />
          )}

          {route.kind === 'econ-tools' && (
            <EconToolsView tab={route.tab} onTabChange={(tab) => setRoute({ kind: 'econ-tools', tab })} econData={lib.books.econ} revealedQuizzes={lib.revealedQuizzes} onToggleReveal={lib.toggleQuizReveal} />
          )}

          {route.kind === 'mba-tools' && (
            <MbaToolsView tab={route.tab} onTabChange={(tab) => setRoute({ kind: 'mba-tools', tab })} data={lib.books.mba} />
          )}

          {route.kind === 'money-tools' && (
            <MoneyToolsView tab={route.tab} onTabChange={(tab) => setRoute({ kind: 'money-tools', tab })} data={lib.books.money} sleepChecked={lib.sleepChecked} onToggleSleep={lib.toggleSleep} revealedQuizzes={lib.revealedQuizzes} onToggleReveal={lib.toggleQuizReveal} />
          )}

          {route.kind === 'mkt-tools' && (
            <MktToolsView tab={route.tab} onTabChange={(tab) => setRoute({ kind: 'mkt-tools', tab })} data={lib.books.mkt} />
          )}

          {route.kind === 'practice' && (
            <PracticeHub tab={route.tab} onTabChange={(tab) => setRoute({ kind: 'practice', tab })} weekLogs={s.weekLogs} onUpdateWeek={s.updateWeekLog} suds={s.suds} onUpdateSuds={s.updateSuds} blueprint={s.blueprint} onChangeBlueprint={s.setBlueprint} rubricScores={s.rubricScores} onChangeRubricScores={s.setRubricScores} slideChecks={s.slideChecks} onChangeSlideChecks={s.setSlideChecks} frames={s.frames} onChangeFrames={s.setFrames} onToast={(msg) => s.pushToast(msg)} />
          )}

          {route.kind === 'prompts' && <PromptsView onToast={(msg) => s.pushToast(msg)} />}
          {route.kind === 'glossary' && <GlossaryView books={lib.books} />}
          {route.kind === 'notes' && (
            <NotesDrawer highlights={s.highlights} books={lib.books} onEdit={(entry) => setNoteModal({ kind: 'edit', entry })} onRemove={s.removeHighlight} onJump={jumpToHighlight} onNavigate={navigate} onToast={(msg) => s.pushToast(msg)} />
          )}
        </main>
      </div>

      <MobileTabBar route={route} activeBookId={lib.activeBookId} lastLessonId={lib.lastByBook[lib.activeBookId] || 'l-1-1'} onNavigate={navigate} />

      {switcherOpen && (
        <BookSwitchSheet activeBookId={lib.activeBookId} readMode={lib.readMode} onToggleReadMode={lib.setReadMode} onSelectBook={handleSelectBook} onClose={() => setSwitcherOpen(false)} />
      )}
      {searchOpen && <SearchModal books={lib.books} onNavigate={navigate} onClose={() => setSearchOpen(false)} />}
      {noteModal && (
        <NoteModal
          quote={noteModal.kind === 'draft' ? noteModal.quote : noteModal.entry.quote}
          initialColor={noteModal.kind === 'draft' ? 'yellow' : noteModal.entry.color}
          initialNote={noteModal.kind === 'draft' ? '' : noteModal.entry.note}
          isEdit={noteModal.kind === 'edit'}
          onSave={(color: HighlightColor, note: string) => {
            if (noteModal.kind === 'draft') s.addHighlight({ bookId: noteModal.bookId, lessonId: noteModal.lessonId, blockId: noteModal.blockId, quote: noteModal.quote, color, note });
            else s.updateHighlight(noteModal.entry.id, { color, note });
            setNoteModal(null);
          }}
          onDelete={noteModal.kind === 'edit' ? () => { s.removeHighlight(noteModal.entry.id); setNoteModal(null); } : undefined}
          onClose={() => setNoteModal(null)}
        />
      )}

      <LucianToastStack toasts={s.toasts} onDismiss={s.dismissToast} />
    </div>
  );
}
export default App;
