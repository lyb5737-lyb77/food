import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mascot } from '../components/common/Mascot'
import { useMakerStore } from '../store/useMakerStore'
import { useRecipeStore } from '../store/useRecipeStore'
import { usePwaInstall } from '../hooks/usePwaInstall'

const InstallMenu = ({ onClose }: { onClose(): void }) => {
  const { canInstall, install, installed, needsManualInstall } = usePwaInstall()
  const url = window.location.origin + '/food/'

  const copyLink = () => {
    navigator.clipboard.writeText(url)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -8 }}
      transition={{ duration: 0.15 }}
      className="absolute top-16 right-0 z-50 bg-white rounded-3xl shadow-2xl border border-peach p-4 w-80"
      onClick={(e) => e.stopPropagation()}
    >
      <p className="font-black text-cocoa text-lg mb-3 px-1">앱 설치 / 공유</p>

      {installed ? (
        <div className="flex items-center gap-3 px-3 py-3 rounded-2xl bg-mint/30 mb-2">
          <span className="text-2xl">✅</span>
          <p className="text-cocoa font-bold">이미 설치되어 있어요!</p>
        </div>
      ) : canInstall ? (
        <button
          onClick={async () => { await install(); onClose() }}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-coral/10 transition-colors cursor-pointer mb-1"
        >
          <span className="text-2xl">📲</span>
          <div className="text-left">
            <p className="font-bold text-cocoa">홈 화면에 설치</p>
            <p className="text-xs text-cocoa-soft">앱처럼 바로 실행할 수 있어요</p>
          </div>
        </button>
      ) : needsManualInstall ? (
        <div className="px-3 py-3 rounded-2xl bg-peach/30 mb-2">
          <p className="font-bold text-cocoa mb-1">📲 iPhone / iPad 설치 방법</p>
          <ol className="text-sm text-cocoa-soft space-y-1 list-decimal list-inside">
            <li>Safari 하단 <strong>공유</strong> 버튼 탭</li>
            <li><strong>홈 화면에 추가</strong> 선택</li>
            <li><strong>추가</strong> 탭</li>
          </ol>
        </div>
      ) : (
        <div className="flex items-center gap-3 px-3 py-3 rounded-2xl bg-peach/30 mb-2">
          <span className="text-2xl">🌐</span>
          <div className="text-left">
            <p className="font-bold text-cocoa">브라우저에서 실행 중</p>
            <p className="text-xs text-cocoa-soft">브라우저 메뉴에서 설치할 수 있어요</p>
          </div>
        </div>
      )}

      <div className="border-t border-peach/40 mt-2 pt-2">
        <button
          onClick={copyLink}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-2xl hover:bg-peach/30 transition-colors cursor-pointer"
        >
          <span className="text-2xl">🔗</span>
          <div className="text-left">
            <p className="font-bold text-cocoa">링크 복사</p>
            <p className="text-xs text-cocoa-soft truncate">{url}</p>
          </div>
        </button>
      </div>
    </motion.div>
  )
}

export const HomeScreen = () => {
  const nav = useNavigate()
  const { draft, startNew, resumeDraft } = useMakerStore()
  const recipeCount = useRecipeStore((s) => s.recipes.length)
  const [showInstall, setShowInstall] = useState(false)

  const handleCreate = () => {
    startNew()
    nav('/maker')
  }

  const handleResume = () => {
    resumeDraft()
    nav('/maker')
  }

  return (
    <div
      className="flex flex-col items-center justify-center h-full gap-8 p-8"
      onClick={() => setShowInstall(false)}
    >
      {/* 설치 버튼 (우상단) */}
      <div className="absolute top-4 right-20 z-40">
        <div className="relative">
          <button
            onClick={(e) => { e.stopPropagation(); setShowInstall((v) => !v) }}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition-colors cursor-pointer ${
              showInstall ? 'bg-coral text-white' : 'bg-peach/60 hover:bg-peach'
            }`}
            title="앱 설치 / 링크 공유"
          >
            📥
          </button>
          <AnimatePresence>
            {showInstall && <InstallMenu onClose={() => setShowInstall(false)} />}
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-4"
      >
        <Mascot mood="cook" size={160} bounce />
        <p className="text-3xl font-bold text-cocoa">오늘은 무엇을 만들어 볼까요?</p>
        <p className="text-lg text-cocoa-soft">나만의 레시피를 기록하고 활용해보세요</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex gap-6 w-full max-w-2xl"
      >
        {/* 레시피 만들기 */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleCreate}
          className="flex-1 bg-white rounded-4xl shadow-card p-8 flex flex-col items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-coral"
        >
          <span className="text-7xl">✏️</span>
          <div className="text-center">
            <p className="text-2xl font-black text-cocoa">레시피 만들기</p>
            <p className="text-base text-cocoa-soft mt-1">조리하면서 실시간 기록</p>
          </div>
        </motion.button>

        {/* 레시피 따라하기 */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => nav('/recipes')}
          className="flex-1 bg-white rounded-4xl shadow-card p-8 flex flex-col items-center gap-4 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-mint"
        >
          <span className="text-7xl">📖</span>
          <div className="text-center">
            <p className="text-2xl font-black text-cocoa">레시피 따라하기</p>
            <p className="text-base text-cocoa-soft mt-1">
              {recipeCount > 0 ? `저장된 레시피 ${recipeCount}개` : '저장된 레시피가 없어요'}
            </p>
          </div>
        </motion.button>
      </motion.div>

      {/* 이어서 만들기 배너 */}
      {draft && draft.title && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleResume}
          className="w-full max-w-2xl bg-butter rounded-3xl px-6 py-4 flex items-center gap-4 shadow-card cursor-pointer hover:shadow-lg transition-shadow"
        >
          <span className="text-3xl">🔄</span>
          <div className="text-left flex-1">
            <p className="font-bold text-cocoa text-lg">이어서 만들기</p>
            <p className="text-cocoa-soft">"{draft.title}" — 작성 중인 레시피가 있어요</p>
          </div>
          <span className="text-2xl text-coral">→</span>
        </motion.button>
      )}
    </div>
  )
}
