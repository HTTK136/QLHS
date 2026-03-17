import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedLegalData() {
  console.log('🔧 Bắt đầu seed dữ liệu tầng pháp lý...\n');

  // 1. Tạo Văn bản pháp luật
  console.log('📜 Tạo văn bản pháp luật...');
  const luatGiaoDuc = await prisma.legalRegulation.create({
    data: {
      code: 'LUAT_43_2019_QH14',
      name: 'Luật Giáo dục số 43/2019/QH14',
      type: 'Luật',
      issuing_agency: 'Quốc hội',
      issue_date: new Date('2019-06-14'),
      effective_date: new Date('2019-07-01'),
      status: 'ACTIVE',
      summary: 'Luật Giáo dục quy định về hệ thống giáo dục quốc dân; nhà trường, cơ sở giáo dục khác và cơ sở dạy nghề; giáo viên, nhà giáo, nhà quản lý giáo dục; người học; trách nhiệm của Nhà nước, tổ chức, cá nhân đối với sự nghiệp giáo dục.',
      full_text_url: 'https://thuvienphapluat.vn/van-ban/Giao-duc/Luat-Giao-duc-2019-43-2019-QH14-429014.aspx'
    }
  });

  const nghiDinh115 = await prisma.legalRegulation.create({
    data: {
      code: 'ND_115_2020_ND_CP',
      name: 'Nghị định 115/2020/NĐ-CP về bảo vệ dữ liệu cá nhân',
      type: 'Nghị định',
      issuing_agency: 'Chính phủ',
      issue_date: new Date('2020-09-27'),
      effective_date: new Date('2020-10-01'),
      status: 'ACTIVE',
      summary: 'Quy định về bảo vệ dữ liệu cá nhân trong hoạt động xử lý dữ liệu cá nhân.',
      full_text_url: 'https://thuvienphapluat.vn/van-ban/Cong-nghe-thong-tin/Nghi-dinh-115-2020-ND-CP-bao-ve-du-lieu-ca-nhan-456543.aspx'
    }
  });

  const thongTu22 = await prisma.legalRegulation.create({
    data: {
      code: 'TT_22_2021_BGDDT',
      name: 'Thông tư 22/2021/TT-BGDĐT về đánh giá học sinh',
      type: 'Thông tư',
      issuing_agency: 'Bộ Giáo dục và Đào tạo',
      issue_date: new Date('2021-07-20'),
      effective_date: new Date('2021-09-01'),
      status: 'ACTIVE',
      summary: 'Quy định về đánh giá học sinh trung học cơ sở và trung học phổ thông.',
      full_text_url: 'https://thuvienphapluat.vn/van-ban/Giao-duc/Thong-tu-22-2021-TT-BGDDT-danh-gia-hoc-sinh-trung-hoc-co-so-trung-hoc-pho-thong-481234.aspx'
    }
  });

  // 2. Tạo Điều khoản pháp lý
  console.log('📋 Tạo điều khoản pháp lý...');
  const dieu7 = await prisma.legalArticle.create({
    data: {
      regulation_id: luatGiaoDuc.id,
      article_number: 'Điều 7',
      title: 'Quyền của người học',
      content: 'Người học có các quyền sau đây: 1) Được nhà trường, cơ sở giáo dục khác tôn trọng và đối xử bình đẳng, được cung cấp đầy đủ thông tin về việc học tập, rèn luyện của mình; 2) Được học trước tuổi, học vượt lớp, học rút ngắn thời gian thực hiện chương trình, học ở tuổi cao hơn tuổi quy định, học kéo dài thời gian, học lưu ban; 3) Được cấp văn bằng, chứng chỉ sau khi tốt nghiệp theo quy định.'
    }
  });

  const dieu5ND115 = await prisma.legalArticle.create({
    data: {
      regulation_id: nghiDinh115.id,
      article_number: 'Điều 5',
      title: 'Nguyên tắc xử lý dữ liệu cá nhân',
      content: 'Việc xử lý dữ liệu cá nhân phải tuân thủ các nguyên tắc sau: 1) Xử lý dữ liệu cá nhân phải được sự đồng ý của chủ thể dữ liệu; 2) Xử lý dữ liệu cá nhân phải công khai, minh bạch về mục đích, phương thức và phạm vi xử lý; 3) Chỉ thu thập dữ liệu cá nhân phù hợp, có liên quan và cần thiết với mục đích xử lý đã thông báo.'
    }
  });

  const dieu10TT22 = await prisma.legalArticle.create({
    data: {
      regulation_id: thongTu22.id,
      article_number: 'Điều 10',
      title: 'Đánh giá kết quả học tập',
      content: 'Đánh giá kết quả học tập của học sinh bao gồm: đánh giá thường xuyên, đánh giá định kỳ và đánh giá tổng kết môn học, hoạt động giáo dục. Kết quả đánh giá được thể hiện bằng nhận xét và điểm số theo thang điểm 10.'
    }
  });

  // 3. Tạo Yêu cầu nghiệp vụ
  console.log('✅ Tạo yêu cầu nghiệp vụ...');
  const req001 = await prisma.requirement.create({
    data: {
      code: 'REQ-001',
      name: 'Bảo vệ thông tin cá nhân học sinh',
      description: 'Hệ thống phải đảm bảo thông tin cá nhân của học sinh được bảo mật, chỉ người có thẩm quyền mới được truy cập.',
      category: 'DATA_PROTECTION',
      priority: 'HIGH',
      regulation_id: nghiDinh115.id,
      article_id: dieu5ND115.id,
      status: 'ACTIVE'
    }
  });

  const req002 = await prisma.requirement.create({
    data: {
      code: 'REQ-002',
      name: 'Xin phép phụ huynh trước khi xử lý dữ liệu',
      description: 'Phải có sự đồng ý bằng văn bản của phụ huynh trước khi thu thập và xử lý thông tin cá nhân của học sinh.',
      category: 'PRIVACY',
      priority: 'HIGH',
      regulation_id: nghiDinh115.id,
      article_id: dieu5ND115.id,
      status: 'ACTIVE'
    }
  });

  const req003 = await prisma.requirement.create({
    data: {
      code: 'REQ-003',
      name: 'Quyền truy cập thông tin học tập',
      description: 'Học sinh và phụ huynh có quyền được cung cấp đầy đủ thông tin về kết quả học tập, rèn luyện.',
      category: 'STUDENT_RIGHTS',
      priority: 'MEDIUM',
      regulation_id: luatGiaoDuc.id,
      article_id: dieu7.id,
      status: 'ACTIVE'
    }
  });

  const req004 = await prisma.requirement.create({
    data: {
      code: 'REQ-004',
      name: 'Đánh giá học sinh theo quy định',
      description: 'Hệ thống phải hỗ trợ đánh giá thường xuyên, định kỳ và tổng kết theo thang điểm 10.',
      category: 'ASSESSMENT',
      priority: 'HIGH',
      regulation_id: thongTu22.id,
      article_id: dieu10TT22.id,
      status: 'ACTIVE'
    }
  });

  // 4. Tạo Biện pháp kiểm soát
  console.log('🛡️ Tạo biện pháp kiểm soát...');
  const ctrl001 = await prisma.control.create({
    data: {
      code: 'CTRL-001',
      name: 'Xác thực và phân quyền người dùng',
      description: 'Hệ thống phải có cơ chế xác thực người dùng (login) và phân quyền truy cập dựa trên vai trò (RBAC).',
      control_type: 'PREVENTIVE',
      implementation: 'Sử dụng JWT token để xác thực. Phân quyền: ADMIN (toàn quyền), TEACHER (xem/sửa lớp mình dạy), PARENT (chỉ xem con mình).',
      responsible: 'Quản trị viên hệ thống',
      frequency: 'CONTINUOUS',
      status: 'ACTIVE'
    }
  });

  const ctrl002 = await prisma.control.create({
    data: {
      code: 'CTRL-002',
      name: 'Quản lý đồng ý xử lý dữ liệu',
      description: 'Lưu trữ và quản lý giấy đồng ý của phụ huynh về việc xử lý dữ liệu cá nhân học sinh.',
      control_type: 'PREVENTIVE',
      implementation: 'Sử dụng bảng DataConsent để lưu trữ thông tin đồng ý, ngày đồng ý và chữ ký phụ huynh.',
      responsible: 'Giáo viên chủ nhiệm',
      frequency: 'YEARLY',
      status: 'ACTIVE'
    }
  });

  const ctrl003 = await prisma.control.create({
    data: {
      code: 'CTRL-003',
      name: 'Ghi log hoạt động hệ thống',
      description: 'Ghi lại tất cả các thao tác quan trọng (thêm, sửa, xóa) để kiểm tra và truy vết.',
      control_type: 'DETECTIVE',
      implementation: 'Sử dụng bảng AuditLog để ghi lại user_id, action, entity_type, old_value, new_value, timestamp.',
      responsible: 'Hệ thống tự động',
      frequency: 'CONTINUOUS',
      status: 'ACTIVE'
    }
  });

  const ctrl004 = await prisma.control.create({
    data: {
      code: 'CTRL-004',
      name: 'Hệ thống quản lý điểm số',
      description: 'Hệ thống cho phép nhập điểm thường xuyên, giữa kỳ, cuối kỳ theo thang điểm 10.',
      control_type: 'PREVENTIVE',
      implementation: 'Sử dụng bảng Score với các trường: type (TX, GK, CK), score (Decimal 4,2), term (HK1, HK2).',
      responsible: 'Giáo viên bộ môn',
      frequency: 'DAILY',
      status: 'ACTIVE'
    }
  });

  // 5. Tạo Mapping: Luật → Yêu cầu → Chức năng
  console.log('🔗 Tạo mapping luật → yêu cầu → chức năng...');
  await prisma.requirementSystemMapping.createMany({
    data: [
      {
        requirement_id: req001.id,
        control_id: ctrl001.id,
        system_feature: 'Đăng nhập và phân quyền',
        module_name: 'Authentication',
        implementation_status: 'COMPLETED',
        implementation_note: 'Đã triển khai JWT authentication và role-based access control',
        test_status: 'PASSED'
      },
      {
        requirement_id: req001.id,
        control_id: ctrl003.id,
        system_feature: 'Ghi log truy cập dữ liệu',
        module_name: 'AuditLog',
        implementation_status: 'COMPLETED',
        implementation_note: 'Đã có bảng AuditLog ghi lại các thao tác',
        test_status: 'PASSED'
      },
      {
        requirement_id: req002.id,
        control_id: ctrl002.id,
        system_feature: 'Quản lý đồng ý phụ huynh',
        module_name: 'DataConsent',
        implementation_status: 'COMPLETED',
        implementation_note: 'Đã có bảng DataConsent lưu thông tin đồng ý',
        test_status: 'PASSED'
      },
      {
        requirement_id: req003.id,
        control_id: ctrl001.id,
        system_feature: 'Xem thông tin học sinh',
        module_name: 'Student',
        implementation_status: 'COMPLETED',
        implementation_note: 'Học sinh/phụ huynh có thể xem thông tin qua hệ thống',
        test_status: 'PASSED'
      },
      {
        requirement_id: req003.id,
        control_id: ctrl001.id,
        system_feature: 'Xem điểm số',
        module_name: 'Score',
        implementation_status: 'COMPLETED',
        implementation_note: 'Có chức năng xem điểm theo học sinh',
        test_status: 'PASSED'
      },
      {
        requirement_id: req004.id,
        control_id: ctrl004.id,
        system_feature: 'Nhập điểm thường xuyên',
        module_name: 'Score',
        implementation_status: 'COMPLETED',
        implementation_note: 'Hỗ trợ nhập điểm TX, GK, CK theo thang 10',
        test_status: 'PASSED'
      },
      {
        requirement_id: req004.id,
        control_id: ctrl004.id,
        system_feature: 'Tính điểm trung bình',
        module_name: 'Score',
        implementation_status: 'COMPLETED',
        implementation_note: 'Có chức năng tính điểm TB môn, TB học kỳ',
        test_status: 'PASSED'
      }
    ]
  });

  console.log('\n✅ Hoàn tất seed dữ liệu tầng pháp lý!');
  console.log('\n📊 Thống kê:');
  console.log(`   - Văn bản pháp luật: 3`);
  console.log(`   - Điều khoản: 3`);
  console.log(`   - Yêu cầu nghiệp vụ: 4`);
  console.log(`   - Biện pháp kiểm soát: 4`);
  console.log(`   - Mapping: 7`);
}

seedLegalData()
  .catch((e) => {
    console.error('❌ Lỗi khi seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
