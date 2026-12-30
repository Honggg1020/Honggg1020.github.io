---
title: AI Agentic Vulnerability Research System
shortName: AVRS
type: Independent Research Project
role: Independent Research · Research Design & Development
status: In Progress
description: 소프트웨어 취약점 연구에 AI Agent를 활용할 때 분석 근거와 검증 결과를 일관되게 기록하는 방법을 연구합니다.
summaryEN: My independent project connects vulnerability research with AI for Security. I’m exploring how to distinguish an agent’s hypotheses from observations that a reviewer can verify.
cvNote: 소프트웨어 취약점 분석 과정에서 AI Agent가 제시한 가설의 신뢰성을 살펴보는 개인 연구입니다.
contribution: AI의 추론과 관찰된 사실을 구분하고, 다른 연구자가 실험 근거를 검토할 수 있는 기록 체계를 설계하고 있습니다.
tags: [Vulnerability Research, AI for Security]
order: 2
featured: true
draft: false
illustration: agent
figures:
  - { after: System Architecture, kind: evidence }
---

## Overview

**AI Agentic Vulnerability Research System**(AVRS)은 소프트웨어 취약점 연구와 AI for Security를 연결하는 개인 연구 프로젝트입니다. AI Agent가 제시한 설명 중 어떤 부분이 실제 관찰과 일치하는지, 다른 사람이 그 판단의 근거를 다시 확인할 수 있는지에 관심이 있습니다.

## Research Motivation

설명이 구체적이어도 이를 뒷받침하는 증거가 부족할 수 있습니다. 연구가 길어지고 여러 차례 중단되면 처음에 세운 가설과 나중에 확인한 사실이 섞이기도 합니다. 분석 결과를 검토하는 사람이 무엇을 근거로 결론을 내렸는지 읽을 수 있는 기록을 목표로 합니다.

## Research Questions

- Agent의 추론과 실험에서 관찰한 사실을 어떻게 구별해 전달할 수 있을까요?
- 연구를 나중에 다시 읽었을 때 어떤 맥락과 불확실성이 남아 있어야 할까요?
- 독립적인 검토자가 같은 근거로 같은 결론에 도달할 수 있을까요?

## System Architecture

구상 중인 구조에서 Codex 기반 Agent의 판단과 Python Core의 기록 규칙은 서로 다른 역할을 맡습니다. 연구자가 허용 범위와 근거를 확인하고 보고서의 결론을 검토하는 방향입니다. 그림은 **연구 기록에 담을 정보와 책임의 구분**을 나타내며, 구현 완료를 뜻하지 않습니다.

## Agent Harness

Agent가 어떤 맥락을 참고했으며 무엇을 추정했는지 검토자가 파악할 수 있도록 하는 것이 목표입니다. 도구 연동과 Agent Skills를 설계할 때도 판단의 근거가 남는지 살펴보고 있습니다.

## State & Context Management

장시간 연구에서는 요약을 반복하면서 반례나 미해결 질문이 사라질 수 있습니다. 연구를 중단했다가 재개해도 기존 관찰, 보류한 판단, 남은 질문을 구별할 수 있는 기록 방식을 검토하고 있습니다.

## Tool-based Validation

AI가 작성한 설명과 도구로 얻은 관찰 기록의 출처를 구분하고자 합니다. 자료가 불충분하거나 서로 모순되면 그 한계가 최종 보고서에도 드러나야 합니다.

## Research Scope & Verification

허용된 연구 범위를 사람이 먼저 확인하고 결과를 독립적으로 검토하는 절차를 구상하고 있습니다. 공개가 허용된 내용만 연구 기록으로 공유합니다.

## Development Status

개인 연구를 진행하고 있습니다. 이 페이지는 연구 질문과 설계 방향을 다루며, 아직 공개할 구현 결과나 평가 수치는 없습니다.

## Evaluation Plan

기록만으로 판단의 출처를 찾을 수 있는지, 연구를 재개한 뒤에도 불확실성이 유지되는지, 독립 검토에서 결론이 어떻게 달라졌는지 살펴볼 계획입니다.

## Future Work

장기적으로 오픈소스 소프트웨어 보안 연구의 재현성과 보고서 품질을 높이는 데 기여하고자 합니다. 검토가 끝난 결과는 공개 범위를 확인한 뒤 Research에 정리할 예정입니다.
