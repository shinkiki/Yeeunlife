export interface ProductSection {
  title: string;
  items: string[];
}

export interface ProductPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  featured?: boolean;
  sections: ProductSection[];
}

export interface TimelineDay {
  day: string;
  title: string;
  steps: string[];
}

export const siteContent = {
  brandName: "예은라이프",
  legalName: "예은장묘산업",
  serviceName: "예은 장례 토탈 서비스",
  representativeName: "이원표",
  businessRegistrationNumber: "239-03-01535",
  openingDate: "2019-10-01",
  businessAddress: "경기도 양주시 백석읍 양주산성로 838-71 서광상가 B3호",
  businessAddressLines: [
    "경기도 양주시 백석읍",
    "양주산성로 838-71",
    "서광상가 B3호",
  ],
  businessType: "서비스, 도소매업",
  businessItems: "장의·장묘·장례서비스, 장례용품",
  priceNote: "가격 기준: info 전단 이미지",
  heroTitle: "믿음과 신뢰의 기업",
  heroSubtitle: "합리적인 가격에 품격있는 후불 장례 서비스",
  heroDescription:
    "임종 전 연락주시면 예와 효를 갖춘 품격 있는 장례 서비스를 받을 수 있습니다.",
  topBarText: "정직하고 투명한 후불제 상조 전문기업",
  representativePhone: "1811-9124",
  representativePhoneHref: "18119124",
  emergencyPhone: "010-6362-3595",
  emergencyPhoneHref: "01063623595",
  naverChannel: "예은라이프",
  greeting:
    "오랜 경험으로 안전한 후불제 장례문화를 책임지겠습니다. 예은라이프는 장례 이후 비용을 정산하는 후불제 원칙으로 유가족의 부담을 덜고, 검증된 장례 인력과 품목으로 마지막 길을 정성껏 함께합니다.",
};

export const homeHighlights = [
  {
    title: "서비스 후 비용지불",
    description: "이용 후 비용을 지불하므로 환급 거부나 위약금 부담 없이 이용할 수 있습니다.",
  },
  {
    title: "합리적인 가격제시",
    description: "광고비와 영업수당 거품을 덜어 합리적인 가격으로 품격 있는 장례를 제공합니다.",
  },
  {
    title: "상품선택 다양성",
    description: "상황과 예산에 맞춰 고객 맞춤형 상품을 선택할 수 있습니다.",
  },
  {
    title: "안심은 두 배",
    description: "상조회사 부도나 폐업으로 인한 선납금 피해 걱정이 없는 후불제 서비스입니다.",
  },
];

export const serviceBenefits = [
  {
    title: "후불제 상조서비스",
    description:
      "현 상조회사 체계는 상조상품 가입 후 매월 선택상품에 대한 금액을 일정기간 나누어 납입하는 동안 선불제 상조라 칭하며 이와 반대로 월 납입금이 없이 장례 행사 후에 전액을 납입 하는 방식을 후불제 상조라 합니다.",
  },
  {
    title: "상품품목 및 서비스 향상",
    description: "서비스 제공 및 매출 경쟁으로 상품의 질을 높이고 고품격 장례 서비스로 진행합니다.",
  },
  {
    title: "상담 즉시 팀장 배정",
    description: "가입과 동시에 장례진행 팀장이 바로 배정되어 초기 대응부터 발인까지 밀착 안내합니다.",
  },
];

export const products: ProductPlan[] = [
  {
    id: "deluxe",
    name: "고급형",
    price: "290만원",
    description: "가장 많이 찾는 기준형 구성으로 핵심 품목과 행정 지원을 균형 있게 담았습니다.",
    featured: true,
    sections: [
      {
        title: "관",
        items: [
          "매장시: 매장용 오동나무 규격관 제공",
          "화장시: 화장용 오동나무 규격관 제공",
        ],
      },
      {
        title: "수의",
        items: ["화장용 삼베 수의"],
      },
      {
        title: "도우미",
        items: ["4명 X 9시간 제공"],
      },
      {
        title: "제단 꽃장식",
        items: ["헌화꽃 30송이 제공"],
      },
      {
        title: "엠블런스",
        items: ["관내 제공 (자택 -> 장례식장/병원 -> 타 장례식장 이동)"],
      },
      {
        title: "링컨 리무진",
        items: [
          "병원 -> 관내 화장장",
          "병원 -> 장지 (150Km 이내 제공)",
        ],
      },
      {
        title: "장의 버스",
        items: ["왕복 150Km 이내 제공"],
      },
      {
        title: "빈소용품 및 입관용품",
        items: ["향, 초, 부의록, 위패 / 명정, 관보, 결관, 알코올"],
      },
      {
        title: "선도차량 장식",
        items: ["종교별 선도장식 제공"],
      },
      {
        title: "화장시 제공 품목",
        items: ["일반 유골함 제공 또는 목함"],
      },
      {
        title: "전문 장례지도사",
        items: ["2명 / 장례절차 진행, 출상, 장지 동행 등 전 과정 지원"],
      },
      {
        title: "수의/대체품 (택일)",
        items: ["도우미 1명 지원 또는 밀폐 유골함"],
      },
      {
        title: "현대식 남 상복",
        items: ["상·하의 5벌 이내 직계가족 지원"],
      },
      {
        title: "현대식 여 상복",
        items: ["전통, 개량 한복 7벌 이내 직계가족 지원"],
      },
    ],
  },
  {
    id: "vip",
    name: "VIP형",
    price: "380만원",
    description: "거리 지원과 상복 지원을 강화한 프리미엄 구성으로 보다 넓은 범위를 커버합니다.",
    sections: [
      {
        title: "관",
        items: [
          "매장시: 매장용 오동나무 규격관 제공",
          "화장시: 화장용 오동나무 규격관 제공",
        ],
      },
      {
        title: "수의",
        items: ["고급 삼베 수의"],
      },
      {
        title: "도우미",
        items: ["6명 X 9시간 제공"],
      },
      {
        title: "제단 꽃장식",
        items: ["제단꽃 20만원 지원, 헌화꽃 30송이 제공"],
      },
      {
        title: "엠블런스",
        items: ["관내 제공 (자택 -> 장례식장/병원 -> 타 장례식장 이동)"],
      },
      {
        title: "링컨 리무진",
        items: [
          "병원 -> 관내 화장장",
          "병원 -> 장지 (300Km 이내 제공)",
        ],
      },
      {
        title: "장의 버스",
        items: ["왕복 300Km 이내 제공"],
      },
      {
        title: "빈소용품 및 입관용품",
        items: ["향, 초, 부의록, 위패 / 명정, 관보, 결관, 알코올"],
      },
      {
        title: "선도차량 장식",
        items: ["종교별 선도장식 제공"],
      },
      {
        title: "화장시 제공 품목",
        items: ["고급 유골함 제공 또는 목함"],
      },
      {
        title: "전문 장례지도사",
        items: ["2명 / 장례절차 진행, 출상, 장지 동행 등 전 과정 지원"],
      },
      {
        title: "수의/대체품 (택일)",
        items: ["도우미 1명 지원 또는 밀폐 유골함"],
      },
      {
        title: "현대식 남 상복",
        items: ["상·하의 8벌 이내 직계가족 지원"],
      },
      {
        title: "현대식 여 상복",
        items: ["전통, 개량 한복 직계가족 필요량 제공"],
      },
    ],
  },
];

export const sharedAdditionalServices = [
  "공원묘지, 납골당, 수목장, 석물공사, 잔디공사 등 알선 안내",
  "화장시설 예약 및 사망 진단서 발급 안내",
  "사망신고, 국민연금, 자동차 이전신고, 상속세 등 기타 행정 안내",
  "국립현충원, 국립 호국원 안장 신청 및 안내 (병무청 및 보훈처 업무 대행 서비스)",
];

export const serviceTimeline: TimelineDay[] = [
  {
    day: "1일차",
    title: "초기 대응과 빈소 준비",
    steps: [
      "장례 발생",
      "긴급 출동",
      "장례지도사 파견",
      "장례절차 안내",
      "화장장 예약",
      "빈소 차림",
      "도우미 배치",
      "접견요령 안내",
    ],
  },
  {
    day: "2일차",
    title: "염습과 조문 진행",
    steps: [
      "염습",
      "성복",
      "성복제",
      "조문객 접대",
    ],
  },
  {
    day: "3일차",
    title: "발인과 장지 동행",
    steps: [
      "장례비용 정산",
      "발인 및 노제",
      "장지 출발",
      "매장 또는 화장",
      "제례 안내",
      "완료",
    ],
  },
];
