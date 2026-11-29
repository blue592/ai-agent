# 야구 뉴스 자동화 워크플로우 설계도

설계 단계 · 실제 구현 및 실행 화면 아님. Make와 Zapier에서 같은 업무를 구현한다.

```mermaid
flowchart TD
  subgraph M[Make]
    M1[RSS 신규 야구 뉴스 감지] --> M2[최신 기사 3개 가져오기] --> M3[OpenAI GPT 기사별 요약] --> M4{Router 키워드 분기}
    M4 -->|선수| M5[Notion 선수 소식 태그]
    M4 -->|감독| M6[Notion 감독 이슈 태그]
    M4 -->|승리| M7[Notion 경기 결과 태그]
  end
  subgraph Z[Zapier]
    Z1[RSS 신규 야구 뉴스 감지] --> Z2[최신 기사 3개 가져오기] --> Z3[OpenAI GPT 기사별 요약] --> Z4{Paths 키워드 분기}
    Z4 -->|선수| Z5[Notion 선수 소식 태그]
    Z4 -->|감독| Z6[Notion 감독 이슈 태그]
    Z4 -->|승리| Z7[Notion 경기 결과 태그]
  end
```

액션 3: 요약 내용 Notion 저장. 액션 4: Select/Multi-select에 키워드 속성 입력.
분기 예시이며 복수 키워드/미일치 처리, RSS 주소, 최신 3건 수집 방식, GPT 모델 및 Notion 연결은 구현 시 검증한다.
이 문서는 생성 이미지의 내용을 옮긴 텍스트 설계도이며 PNG 원본이나 실제 실행 증적이 아니다.
