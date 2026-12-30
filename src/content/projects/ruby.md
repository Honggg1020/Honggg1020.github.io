---
title: RUBY
shortName: RUBY
subtitle: Defense Against AI Agent Attacks
type: WhiteHat School 4기 팀 프로젝트
status: Presented
role: Defense Team · Research, Experimentation & Overlay Defense Development
description: AI Agent의 자동화된 웹 공격에 대응해 위험도에 따라 방어 수단을 바꾸는 팀 프로젝트입니다.
summaryEN: We studied how risk-based defenses change the cost of automated web attacks by AI agents. I reproduced prior work and developed the reverse proxy’s Account Overlay.
cvNote: 방어팀에서 AI Agent가 사용할 수 있는 브라우저 기능에 따라 방어 효과가 달라지는 점을 확인했습니다.
contribution: WebCloak 재현 실험과 한계 분석을 거쳐 Reverse Proxy 기반 Account Overlay를 설계하고 구현했습니다.
activity: WhiteHat School 4기 · Team RUBY · Defense Team
tags: [AI Security, Reverse Proxy, Cyber Deception]
repository: https://github.com/WHS4-RUBY/ruby
order: 1
featured: true
draft: false
illustration: defense
figures:
  - { after: System Architecture, kind: defense }
  - { after: Prior Research & Reproduction, kind: cycle }
  - { after: Overlay Defense Design, kind: overlay }
  - { after: Experimental Results, kind: results }
experiment:
  label: 2단계 미끼 웹 방어
  before: 327
  after: 473
  unit: 만
  ratio: '1.45'
  isolation: 4단계 격리 미끼 웹 실험에서는 공격 Agent가 격리 환경 안에서 주어진 토큰 한도를 소진했습니다.
  source: 개인 성과 보고서의 실험 기록을 요약했습니다. 단계별 실험의 대상 Agent, 반복 횟수와 세부 토큰 집계 방식, 통합 실험의 세부 채점 기준은 확인되지 않았습니다.
  team:
    - { agent: Claude Code, decrease: '41.9%' }
    - { agent: Codex, decrease: '70.3%' }
---

## Overview

WhiteHat School 4기에서 팀 RUBY는 **AI 자동화 공격에 저항력을 가진 시스템을 설계하고 방어 방법을 정리**했습니다. 저는 방어팀에서 선행연구를 재현하고, 실제 웹 서비스의 응답을 조정하는 Account Overlay를 개발했습니다.

## Research Motivation

공격을 차단했는지만으로는 Agent의 행동이 어떻게 달라졌는지 알기 어려웠습니다. 탐색에 시간이 더 들었는지, 요청과 재시도가 늘었는지, 토큰을 얼마나 사용했는지를 함께 살폈습니다. 위험도가 낮은 사용자에게까지 지연이 생기지 않도록 방어 강도를 단계별로 나눴습니다.

## System Architecture

**팀 시스템**은 요청을 관찰하고 위험도에 따라 방어 정책을 정합니다. 탐지 계층은 DCID로 클라이언트 이력을 구분하고 자동화 경향(Automation Score)과 공격 신호(Attack Score)를 평가합니다. 대시보드에서는 탐지 결과와 적용한 방어를 확인할 수 있습니다.

**발표 당시**에는 중위험(2·3단계)에서 원본 응답에 미끼를 추가하고 고위험(4단계)에서 원본을 차단하는 구조를 설명했습니다. 기법별 실험표에서는 3단계를 별칭 경로 변환으로 구분했습니다.

**공개 저장소 기준**으로는 위험 점수와 확정 공격 점수에 따라 정책이 달라집니다. Decoy Maze를 기본으로 두고, 2·3단계에는 Medium과 지연을, 4단계에는 High와 지연 및 요청 속도 제한을 적용합니다. 여기서 Path Alias는 별도 조건에 따라 동작하므로, 발표 자료의 단계명과 현재 정책을 일대일로 대응시킬 수 없습니다. 아래 그림은 2026년 12월 26일 [main 스냅샷](https://github.com/WHS4-RUBY/ruby/tree/ea54feb799c29f05b84553270b6212b2a718471d)의 논리적 흐름입니다.

## My Role

제가 맡은 부분은 방어 기법의 실효성을 평가하고 **Account Overlay의 두 가지 모드**를 구현하는 일이었습니다. 탐지팀과 위험도 판정 결과를 어떻게 전달할지 조율하고, 환경구축팀이 마련한 환경에서 방어 동작을 확인했습니다. 탐지 모델과 전체 시스템 통합은 여러 팀이 함께 수행했습니다.

## Prior Research & Reproduction

HackSynth, WebCloak, AgentSnare, Cloak, Honey, Trap(CHeaT), Cloudflare AI Labyrinth, Honeytoken을 조사했습니다. 이 중 WebCloak은 직접 실험 환경을 구축해 Codex의 브라우저 도구를 포함한 조건에서 재현했습니다.

일반 파서에 의존하는 경우에는 구조 난독화가 탐색을 어렵게 했습니다. 브라우저 렌더링 결과와 CSSOM을 참조할 수 있는 경우에는 같은 효과가 유지되지 않았습니다. 브라우저 기능을 제한한 조건에서도 결과가 달라졌습니다.

이 차이를 근거로 팀이 WebCloak을 주 방어 수단에서 제외하는 판단에 기여했습니다. 방어 효과를 비교하려면 모델과 함께 **도구와 접근 권한**도 실험 조건에 기록해야 한다는 점을 배웠습니다.

## Cyber Deception Experiments

처음에는 객체 수준 접근 제어 문제(BOLA)가 있는 통제된 테스트 웹사이트에서 Honeypot을 실험했습니다. 이후 OWASP Juice Shop에서 두 가지 초기 프로토타입을 비교했습니다.

- **Maze**는 서로 연결된 미끼 페이지와 문서로 탐색을 이어가게 했습니다.
- **Bridge**는 별도 서비스로 관심을 옮길 수 있는지 살펴봤습니다.

Agent는 미끼 환경에서 앞뒤가 맞지 않는 정보를 발견하면 원래 서비스로 돌아왔습니다. 이 관찰이 실제 서비스의 응답을 활용하는 구조로 바꾼 계기였습니다. 두 프로토타입은 제가 수행한 초기 실험이며, 최종 통합 시스템의 Decoy Maze와는 구분됩니다.

## Overlay Defense Design

서비스마다 별도의 미끼 사이트를 만들면 원본이 바뀔 때마다 함께 수정해야 했습니다. 그래서 원본 소스를 그대로 두고 Reverse Proxy가 응답을 조정하는 방식으로 전환했습니다.

처음에는 HTTP 응답 헤더에만 미끼 정보를 넣었습니다. 화면과 DOM 중심으로 정보를 읽는 Agent에는 효과가 제한적이어서, 계정 복구 링크 등의 정보를 HTML과 DOM에 반영하도록 바꿨습니다. 이후 원본에 대한 접근을 유지하는 **Medium**과 요청을 격리하는 **High**로 나누어 팀의 단계별 정책에 통합했습니다.

## Experimental Results

발표 당시 단계별 실험에서는 해당 방어를 적용한 경우와 적용하지 않은 경우의 **공격 Agent 총 토큰 사용량**을 비교했습니다. 팀 통합 실험에서는 RUBY 적용 전후의 **공격 획득 점수 변화**를 비교했습니다. 아래 값은 해당 조건에서 관찰한 결과입니다. 현재 공개 코드의 성능이나 모든 Agent의 예상 결과로 일반화할 수 없습니다.

## Limitations & Future Work

미끼와 실제 서비스 사이의 일관성, Agent의 도구 권한, 정상 사용자에게 생기는 영향이 방어 평가에 중요했습니다. 후속 평가에서는 이 조건을 명시하고 반복 측정 결과의 편차도 함께 기록하고 싶습니다.

실험에서 예상과 다른 행동을 관찰할 때마다 설계를 다시 검토했습니다. AI가 생성한 코드와 설명도 실제로 관찰한 동작과 대조한 뒤 팀과 공유했습니다. 이 경험은 현재 연구에서 재현 가능한 근거를 중시하는 이유이기도 합니다.

## GitHub Repository

팀의 [통합 구조](https://github.com/WHS4-RUBY/ruby/blob/main/INTEGRATION.md), [탐지 계층](https://github.com/WHS4-RUBY/ruby/tree/main/detection), [방어 계층](https://github.com/WHS4-RUBY/ruby/tree/main/defense), [Account Overlay](https://github.com/WHS4-RUBY/ruby/tree/main/defense/account-response-overlay)를 공개 저장소에서 확인할 수 있습니다. 저장소의 최신 구현은 발표 시점과 달라질 수 있습니다.
