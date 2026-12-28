import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  MoreHorizontal,
  Bell,
  BellOff,
  ArrowRight,
  X,
  Check,
  LogOut,
  Wifi,
  Battery,
  Plus,
  Users
} from 'lucide-react';
import { GROUP_MEMBERS_DIRECTORY, getDeterministicAvatar } from './MockData';
import userAvatar from '../../../assets/avatar.png';

const getMemberInfo = (key, userProfileData) => {
  if (key === 'self') {
    const username = userProfileData?.username || 'ghost_mind';
    return {
      id: 'self',
      handle: `@${username}`,
      color: '#FF4500',
      isOnline: true,
      role: 'Admin',
      avatarImage: userProfileData?.avatarValue?.startsWith('http')
        ? userProfileData.avatarValue
        : userAvatar
    };
  }
  const found = GROUP_MEMBERS_DIRECTORY[key];
  if (found) return found;
  return {
    id: key,
    handle: `@${key}`,
    color: 'rgba(255,255,255,0.65)',
    isOnline: false,
    role: 'Member',
    avatarImage: getDeterministicAvatar(key)
  };
};

export const StackedGroupAvatar = ({
  avatars = [],
  size = 40,
  hasOnline = false,
  ringColor = '#0c0c10'
}) => {
  const innerSize = Math.round(size * 0.68);
  const first = getMemberInfo(avatars[0] || 'riya_m');
  const second = getMemberInfo(avatars[1] || 'arjun_k');

  return (
    <div
      className="relative shrink-0"
      style={{ width: `${size}px`, height: `${size}px` }}
    >
      <img
        src={second.avatarImage}
        alt=""
        className="absolute top-0 right-0 rounded-full object-cover"
        style={{
          width: `${innerSize}px`,
          height: `${innerSize}px`,
          border: `2px solid ${ringColor}`
        }}
      />
      <img
        src={first.avatarImage}
        alt=""
        className="absolute bottom-0 left-0 rounded-full object-cover"
        style={{
          width: `${innerSize}px`,
          height: `${innerSize}px`,
          border: `2px solid ${ringColor}`
        }}
      />
      {hasOnline && (
        <div
          className="absolute bottom-[1px] right-[1px] w-[9px] h-[9px] rounded-full bg-[#FF4500]"
          style={{ border: `1.5px solid ${ringColor}` }}
        />
      )}
    </div>
  );
};

export const GroupRow = ({ group, onSelect }) => {
  const hasUnread = group.unreadCount > 0;
  const senderPrefix =
    group.lastSender === 'you' || group.lastSender === 'self'
      ? 'you'
      : group.lastSender;

  return (
    <div
      onClick={() => onSelect(group)}
      className={`flex gap-[10px] p-[10px_12px] border-b-[0.5px] border-[rgba(255,255,255,0.05)] cursor-pointer transition-colors hover:bg-[rgba(255,255,255,0.03)] ${
        hasUnread ? 'bg-[rgba(255,255,255,0.02)]' : 'bg-[#0c0c10]'
      }`}
    >
      <StackedGroupAvatar
        avatars={group.avatars}
        size={40}
        hasOnline={group.isOnline}
      />

      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <div className="flex justify-between items-center gap-[6px]">
          <div className="flex items-center gap-[4px] min-w-0">
            <span className="text-[12px] font-medium text-white truncate">
              {group.name}
            </span>
            {group.isMuted && (
              <BellOff
                size={10}
                className="text-[rgba(255,255,255,0.3)] shrink-0"
              />
            )}
          </div>
          <span className="text-[9px] text-[rgba(255,255,255,0.25)] shrink-0">
            {group.time}
          </span>
        </div>

        <div
          className={`text-[11px] truncate whitespace-nowrap mt-[1px] ${
            hasUnread
              ? 'text-[rgba(255,255,255,0.7)]'
              : 'text-[rgba(255,255,255,0.4)]'
          }`}
        >
          {senderPrefix}: {group.preview}
        </div>
      </div>

      <div className="flex flex-col items-end justify-center shrink-0 w-[20px]">
        {hasUnread && (
          <div
            className="min-w-[16px] h-[16px] px-[4px] rounded-full text-[9px] font-semibold text-white flex items-center justify-center"
            style={{
              backgroundColor: group.isMuted
                ? 'rgba(255,255,255,0.18)'
                : '#FF4500'
            }}
          >
            {group.unreadCount}
          </div>
        )}
      </div>
    </div>
  );
};

export const GroupListSection = ({
  groups,
  searchQuery,
  onSelectGroup,
  onOpenCreate
}) => {
  if (groups.length === 0) {
    return (
      <div className="flex flex-col items-center pt-[40px] px-[20px]">
        <div className="w-[48px] h-[48px] rounded-full bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center mb-[8px]">
          <Users size={22} className="text-[rgba(255,255,255,0.2)]" />
        </div>
        <h3 className="text-[13px] font-medium text-white mb-[4px]">
          {searchQuery ? 'No groups found' : 'No groups yet'}
        </h3>
        <p className="text-[11px] text-[rgba(255,255,255,0.3)] text-center leading-[1.5] max-w-[220px]">
          {searchQuery
            ? `No groups match "${searchQuery}".`
            : 'Create a group to start chatting with multiple people.'}
        </p>
        <button
          onClick={onOpenCreate}
          className="mt-[16px] w-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-[12px] p-[10px_12px] flex items-center gap-[8px] cursor-pointer hover:bg-[rgba(255,255,255,0.1)] transition-colors"
        >
          <Plus size={16} className="text-[rgba(255,255,255,0.6)]" />
          <span className="flex-1 text-left text-[12px] text-[rgba(255,255,255,0.65)]">
            Create a new group
          </span>
          <ArrowRight size={14} className="text-[rgba(255,255,255,0.3)]" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-[20px]">
      {groups.map((group) => (
        <GroupRow key={group.id} group={group} onSelect={onSelectGroup} />
      ))}
    </div>
  );
};

const SheetShell = ({ visible, onClose, maxHeight = '80%', children }) => (
  <AnimatePresence>
    {visible && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="absolute inset-0 z-[100] bg-black/75"
        />
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          style={{ maxHeight }}
          className="absolute bottom-0 inset-x-0 z-[101] bg-[#141418] rounded-t-[20px] border-t border-white/10 flex flex-col overflow-hidden"
        >
          <div className="w-[36px] h-[4px] bg-white/15 rounded-full mx-auto mt-[10px] mb-[10px] shrink-0" />
          {children}
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const ToggleSwitch = ({ enabled, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="relative w-[38px] h-[22px] rounded-[20px] transition-colors duration-200 ease-in-out shrink-0 cursor-pointer border-none"
    style={{
      backgroundColor: enabled ? '#ff5a1a' : 'rgba(255,255,255,0.15)'
    }}
  >
    <div
      className="absolute top-[2px] w-[18px] h-[18px] bg-white rounded-full transition-all duration-200 ease-in-out"
      style={{ left: enabled ? '18px' : '2px' }}
    />
  </button>
);

const GroupInfoSheet = ({
  visible,
  group,
  userProfileData,
  onClose,
  onToggleMute,
  onLeaveGroup
}) => {
  const [confirmLeave, setConfirmLeave] = useState(false);

  const handleClose = () => {
    setConfirmLeave(false);
    onClose();
  };

  if (!group) return null;

  return (
    <SheetShell visible={visible} onClose={handleClose} maxHeight="78%">
      <div className="overflow-y-auto px-[14px] pb-[18px] [scrollbar-width:none]">
        <div className="flex flex-col items-center text-center pb-[14px] border-b-[0.5px] border-white/[0.07]">
          <StackedGroupAvatar
            avatars={group.avatars}
            size={52}
            hasOnline={group.isOnline}
            ringColor="#141418"
          />
          <h3 className="text-[14px] font-semibold text-white mt-[8px]">
            {group.name}
          </h3>
          <span className="text-[10px] text-[rgba(255,255,255,0.4)] mt-[2px]">
            {group.memberCount} members
          </span>
        </div>

        <div className="flex items-center justify-between py-[12px] px-[2px] border-b-[0.5px] border-white/[0.07]">
          <div className="flex items-center gap-[10px]">
            {group.isMuted ? (
              <BellOff size={15} className="text-white/60" />
            ) : (
              <Bell size={15} className="text-white/60" />
            )}
            <span className="text-[12px] font-medium text-white">
              Mute notifications
            </span>
          </div>
          <ToggleSwitch enabled={group.isMuted} onToggle={onToggleMute} />
        </div>

        <div className="pt-[12px] pb-[4px] text-[9px] font-semibold tracking-[0.06em] text-white/35">
          MEMBERS ({group.members.length})
        </div>
        <div className="flex flex-col">
          {group.members.map((key) => {
            const member = getMemberInfo(key, userProfileData);
            return (
              <div
                key={key}
                className="flex items-center gap-[10px] py-[8px] px-[2px] border-b-[0.5px] border-white/[0.05]"
              >
                <div className="relative shrink-0">
                  <img
                    src={member.avatarImage}
                    alt={member.handle}
                    className="w-[30px] h-[30px] rounded-full object-cover"
                  />
                  {member.isOnline && (
                    <div className="absolute bottom-0 right-0 w-[8px] h-[8px] rounded-full bg-[#FF4500] border-[1.5px] border-[#141418]" />
                  )}
                </div>
                <span className="flex-1 text-[11.5px] font-medium text-white truncate">
                  {member.handle}
                  {key === 'self' && (
                    <span className="text-white/35 font-normal"> (You)</span>
                  )}
                </span>
                {member.role === 'Admin' && (
                  <span className="text-[9px] text-white/40">Admin</span>
                )}
              </div>
            );
          })}
        </div>

        {confirmLeave ? (
          <div className="mt-[14px] p-[10px] rounded-[12px] bg-rose-500/10 border border-rose-500/25 flex flex-col gap-[8px]">
            <div className="text-[11px] text-white/90 text-center">
              Leave <span className="font-semibold">{group.name}</span>?
            </div>
            <div className="flex gap-[8px]">
              <button
                onClick={() => setConfirmLeave(false)}
                className="flex-1 py-[7px] rounded-[9px] bg-white/[0.07] text-[11px] font-medium text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setConfirmLeave(false);
                  onLeaveGroup(group.id);
                }}
                className="flex-1 py-[7px] rounded-[9px] bg-rose-500 text-[11px] font-semibold text-white cursor-pointer"
              >
                Leave
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setConfirmLeave(true)}
            className="mt-[14px] w-full py-[9px] rounded-[12px] bg-rose-500/10 border border-rose-500/25 text-rose-400 text-[11.5px] font-medium flex items-center justify-center gap-[6px] cursor-pointer hover:bg-rose-500/15 transition-colors"
          >
            <LogOut size={13} />
            Leave group
          </button>
        )}
      </div>
    </SheetShell>
  );
};

export const GroupThreadScreen = ({
  group,
  userProfileData,
  onBack,
  onUpdateGroup,
  onLeaveGroup
}) => {
  const [draft, setDraft] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [group?.id, group?.messages?.length]);

  if (!group) return null;

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    const newMsg = {
      id: `grp-msg-${Date.now()}`,
      sender: 'self',
      isMine: true,
      time: 'Just now',
      text: trimmed
    };
    onUpdateGroup(group.id, (prev) => ({
      ...prev,
      messages: [...prev.messages, newMsg],
      preview: trimmed,
      lastSender: 'you',
      time: 'now'
    }));
    setDraft('');
  };

  return (
    <motion.div
      key={`group-thread-${group.id}`}
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="absolute inset-0 flex flex-col bg-[#0c0c10] text-white overflow-hidden z-[60] font-sans"
    >
      {/* Status Bar */}
      <div className="flex justify-between items-center pt-[12px] px-[20px] pb-[4px] shrink-0">
        <span className="text-[11px] text-white font-medium">9:41</span>
        <div className="flex items-center gap-[5px] text-white">
          <Wifi size={12} strokeWidth={2.5} />
          <Battery size={14} strokeWidth={2.5} />
        </div>
      </div>

      {/* Header */}
      <div className="pt-[10px] px-[12px] pb-[12px] flex items-center justify-between border-b-[0.5px] border-[rgba(255,255,255,0.07)] bg-[#0c0c10] shrink-0">
        <div className="flex items-center gap-[10px] min-w-0">
          <button
            onClick={onBack}
            className="w-[26px] h-[26px] rounded-full bg-[rgba(255,255,255,0.07)] flex items-center justify-center shrink-0 cursor-pointer"
          >
            <ChevronLeft size={16} className="text-white" />
          </button>
          <button
            onClick={() => setShowInfo(true)}
            className="flex items-center gap-[10px] min-w-0 cursor-pointer text-left"
          >
            <StackedGroupAvatar
              avatars={group.avatars}
              size={32}
              hasOnline={group.isOnline}
            />
            <div className="flex flex-col min-w-0">
              <span className="text-[13px] font-semibold text-white truncate max-w-[155px]">
                {group.name}
              </span>
              <span className="text-[9px] text-[rgba(255,255,255,0.35)]">
                {group.memberCount} members
              </span>
            </div>
          </button>
        </div>

        <button
          onClick={() => setShowInfo(true)}
          className="w-[26px] h-[26px] rounded-full bg-[rgba(255,255,255,0.07)] flex items-center justify-center shrink-0 cursor-pointer"
        >
          <MoreHorizontal size={14} className="text-white" />
        </button>
      </div>

      {/* Message List */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-[12px] py-[10px] flex flex-col gap-[8px] [scrollbar-width:none]"
      >
        <div className="flex justify-center my-[6px]">
          <span className="text-[9px] text-[rgba(255,255,255,0.25)]">
            Today
          </span>
        </div>

        {group.messages.map((msg, index) => {
          if (msg.type === 'system') {
            return (
              <div key={msg.id} className="flex justify-center my-[4px]">
                <span className="text-[9px] text-[rgba(255,255,255,0.32)]">
                  {msg.text}
                </span>
              </div>
            );
          }

          const prevMsg = group.messages[index - 1];
          const nextMsg = group.messages[index + 1];
          const isSameAsPrev =
            prevMsg && prevMsg.type !== 'system' && prevMsg.sender === msg.sender;
          const isSameAsNext =
            nextMsg && nextMsg.type !== 'system' && nextMsg.sender === msg.sender;
          const member = getMemberInfo(msg.sender, userProfileData);

          if (msg.isMine) {
            return (
              <div
                key={msg.id}
                className={`flex flex-col items-end ${isSameAsPrev ? '' : 'mt-[4px]'}`}
              >
                <div className="bg-[#FF4500] text-white p-[8px_11px] text-[11px] leading-[1.5] rounded-[14px_14px_4px_14px] max-w-[220px]">
                  {msg.text}
                </div>
                {!isSameAsNext && (
                  <span className="text-[8px] text-[rgba(255,255,255,0.2)] mt-[3px]">
                    {msg.time}
                  </span>
                )}
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex items-end gap-[7px] ${isSameAsPrev ? '' : 'mt-[4px]'}`}
            >
              {isSameAsNext ? (
                <div className="w-[22px] h-[22px] shrink-0" />
              ) : (
                <img
                  src={member.avatarImage}
                  alt={member.handle}
                  className="w-[22px] h-[22px] shrink-0 rounded-full object-cover"
                />
              )}

              <div className="flex flex-col items-start min-w-0">
                {!isSameAsPrev && (
                  <span
                    className="text-[9px] font-medium mb-[2px] ml-[2px]"
                    style={{ color: member.color }}
                  >
                    {member.handle}
                  </span>
                )}
                <div className="bg-[rgba(255,255,255,0.09)] border border-[rgba(255,255,255,0.07)] text-white p-[8px_11px] text-[11px] leading-[1.5] rounded-[14px_14px_14px_4px] max-w-[220px]">
                  {msg.text}
                </div>
                {!isSameAsNext && (
                  <span className="text-[8px] text-[rgba(255,255,255,0.2)] mt-[3px]">
                    {msg.time}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Composer */}
      <div className="p-[8px_12px] pb-[16px] border-t-[0.5px] border-[rgba(255,255,255,0.07)] bg-[#0c0c10] flex items-end gap-[8px] shrink-0">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Message..."
          className="flex-1 bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-[20px] p-[8px_12px] text-[11px] text-white outline-none placeholder:text-[rgba(255,255,255,0.45)] resize-none min-h-[34px] max-h-[70px]"
          rows={1}
        />
        <button
          onClick={handleSend}
          disabled={!draft.trim()}
          className={`w-[30px] h-[30px] rounded-full bg-[#FF4500] flex items-center justify-center shrink-0 mb-[2px] transition-opacity cursor-pointer ${
            draft.trim() ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <ArrowRight size={14} className="text-white" />
        </button>
      </div>

      <GroupInfoSheet
        visible={showInfo}
        group={group}
        userProfileData={userProfileData}
        onClose={() => setShowInfo(false)}
        onToggleMute={() =>
          onUpdateGroup(group.id, (prev) => ({
            ...prev,
            isMuted: !prev.isMuted
          }))
        }
        onLeaveGroup={(id) => {
          setShowInfo(false);
          onLeaveGroup(id);
        }}
      />
    </motion.div>
  );
};

export const CreateGroupSheet = ({ visible, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [selectedKeys, setSelectedKeys] = useState(
    () => new Set(['riya_m', 'arjun_k'])
  );

  const candidates = Object.values(GROUP_MEMBERS_DIRECTORY);

  const toggleMember = (key) => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed || selectedKeys.size === 0) return;
    const memberKeys = Array.from(selectedKeys);
    const newGroup = {
      id: `grp-${Date.now()}`,
      name: trimmed,
      memberCount: memberKeys.length + 1,
      unreadCount: 0,
      isOnline: true,
      isMuted: false,
      sortOrder: 0,
      time: 'now',
      lastSender: 'you',
      preview: 'Group created',
      avatars: memberKeys.slice(0, 2),
      members: ['self', ...memberKeys],
      messages: [
        {
          id: `ns-${Date.now()}`,
          type: 'system',
          text: `You created ${trimmed}`
        }
      ]
    };
    onCreate(newGroup);
    setName('');
    setSelectedKeys(new Set(['riya_m', 'arjun_k']));
  };

  const canSubmit = name.trim().length > 0 && selectedKeys.size > 0;

  return (
    <SheetShell visible={visible} onClose={onClose} maxHeight="82%">
      <div className="flex items-center justify-between px-[14px] pb-[10px] border-b-[0.5px] border-white/[0.07] shrink-0">
        <h3 className="text-[14px] font-semibold text-white">New Group</h3>
        <button
          onClick={onClose}
          className="w-[26px] h-[26px] rounded-full bg-white/[0.07] flex items-center justify-center text-white cursor-pointer"
        >
          <X size={13} />
        </button>
      </div>

      <div className="overflow-y-auto px-[14px] py-[12px] pb-[18px] flex flex-col gap-[14px] [scrollbar-width:none]">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Group name"
          className="w-full bg-white/[0.06] border border-white/[0.1] rounded-[10px] px-[12px] py-[9px] text-[12px] text-white outline-none placeholder:text-white/35 focus:border-white/25"
        />

        <div>
          <div className="text-[9px] font-semibold tracking-[0.06em] text-white/35 mb-[6px]">
            ADD MEMBERS ({selectedKeys.size})
          </div>
          <div className="flex flex-col">
            {candidates.map((m) => {
              const selected = selectedKeys.has(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMember(m.id)}
                  className="flex items-center gap-[10px] py-[7px] px-[2px] border-b-[0.5px] border-white/[0.05] text-left cursor-pointer"
                >
                  <img
                    src={m.avatarImage}
                    alt={m.handle}
                    className="w-[28px] h-[28px] rounded-full object-cover shrink-0"
                  />
                  <span className="flex-1 text-[11.5px] font-medium text-white truncate">
                    {m.handle}
                  </span>
                  <span
                    className="w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      border: `1.5px solid ${
                        selected ? '#FF4500' : 'rgba(255,255,255,0.22)'
                      }`,
                      backgroundColor: selected ? '#FF4500' : 'transparent'
                    }}
                  >
                    {selected && (
                      <Check size={11} className="text-white" strokeWidth={3} />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
          className={`w-full py-[10px] rounded-[12px] text-[12px] font-semibold text-white bg-[#FF4500] transition-opacity cursor-pointer ${
            canSubmit ? 'opacity-100' : 'opacity-40'
          }`}
        >
          Create Group
        </button>
      </div>
    </SheetShell>
  );
};
